import asyncio
from contextlib import suppress
from fastapi import FastAPI, APIRouter, Query, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
import warnings
from datetime import datetime, timezone, timedelta

from google_auth_oauthlib.flow import Flow
from googleapiclient.discovery import build as gbuild
from google.auth.transport.requests import Request as GoogleRequest
from google.oauth2.credentials import Credentials
from fastapi.responses import RedirectResponse


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

BASE_FEE = 1199

GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "")
GOOGLE_CLIENT_SECRET = os.environ.get("GOOGLE_CLIENT_SECRET", "")
SHEETS_REDIRECT_URI = os.environ.get("SHEETS_REDIRECT_URI", "")
SHEETS_SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "openid",
    "https://www.googleapis.com/auth/userinfo.email",
    "https://www.googleapis.com/auth/userinfo.profile",
]

DELEGATE_HEADERS = [
    "Timestamp", "Name", "Email", "Phone", "Guardian Name", "Guardian Phone",
    "Class & School", "Committee 1", "Portfolio 1 (C1)", "Portfolio 2 (C1)",
    "Committee 2 (Backup)", "Portfolio (Backup)", "Discount Code", "Fee Due (INR)", "Payment Status",
]
CA_HEADERS = ["Timestamp", "Name", "Grade", "School", "Contact Number", "Email", "Previous Experience", "Why Join"]

INDEXES: dict[str, list[IndexModel]] = {
    "registrations": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("email", ASCENDING)], name="email"),
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
    "campus_ambassadors": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
    "discount_codes": [
        IndexModel([("code", ASCENDING)], name="code", unique=True),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


async def seed_discount_codes() -> None:
    """Seed sample institutional codes once (idempotent)."""
    samples = [
        {"code": "KAANGER100", "discount_amount": 100, "description": "Sample institutional code - Rs 100 off"},
        {"code": "KVAEARLY", "discount_amount": 200, "description": "Sample institutional code - Rs 200 off"},
    ]
    for s in samples:
        await db.discount_codes.update_one(
            {"code": s["code"]}, {"$setOnInsert": s}, upsert=True
        )


class CampusAmbassadorCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    grade: str = Field(min_length=1, max_length=40)
    school: str = Field(min_length=2, max_length=200)
    phone: str = Field(min_length=8, max_length=20)
    email: EmailStr
    experience: str = Field(min_length=2, max_length=1000)
    why_join: str = Field(min_length=2, max_length=1000)


class CampusAmbassador(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    grade: str
    school: str
    phone: str
    email: str
    experience: str
    why_join: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


app = FastAPI()
api_router = APIRouter(prefix="/api")


class RegistrationCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=8, max_length=20)
    guardian_name: str = Field(min_length=2, max_length=120)
    guardian_phone: str = Field(min_length=8, max_length=20)
    institution: str = Field(min_length=2, max_length=200)
    committee_preference: str = Field(min_length=2, max_length=120)
    committee_preference_2: Optional[str] = Field(default=None, max_length=120)
    portfolio_preference: str = Field(min_length=2, max_length=120)
    portfolio_preference_alt: str = Field(min_length=2, max_length=120)
    portfolio_preference_2: Optional[str] = Field(default=None, max_length=120)
    discount_code: Optional[str] = Field(default=None, max_length=40)


class Registration(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    email: str
    phone: str
    guardian_name: str
    guardian_phone: str
    institution: str
    committee_preference: str
    committee_preference_2: Optional[str] = None
    portfolio_preference: str
    portfolio_preference_alt: str
    portfolio_preference_2: Optional[str] = None
    discount_code: Optional[str] = None
    discount_applied: int = 0
    fee_due: int = BASE_FEE
    payment_status: str = "pending"  # payment gateway to be enabled later
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


@api_router.get("/")
async def root():
    return {"message": "Kaanger Valley MUN API"}


@api_router.get("/fee")
async def get_fee():
    return {"base_fee": BASE_FEE, "currency": "INR", "label": "Early Bird"}


@api_router.get("/discount-codes/validate")
async def validate_discount_code(code: str = Query(min_length=2, max_length=40)):
    doc = await db.discount_codes.find_one(
        {"code": code.strip().upper()}, {"_id": 0}
    )
    if not doc:
        return {"valid": False, "discount_amount": 0, "fee_due": BASE_FEE}
    fee_due = max(0, BASE_FEE - int(doc["discount_amount"]))
    return {
        "valid": True,
        "discount_amount": int(doc["discount_amount"]),
        "fee_due": fee_due,
        "code": doc["code"],
    }


@api_router.post("/registrations", response_model=Registration)
async def create_registration(input: RegistrationCreate):
    if input.committee_preference_2 and not (input.portfolio_preference_2 or "").strip():
        raise HTTPException(status_code=400, detail="Portfolio preference is required for your backup committee")
    discount = 0
    code = None
    if input.discount_code and input.discount_code.strip():
        code = input.discount_code.strip().upper()
        doc = await db.discount_codes.find_one({"code": code}, {"_id": 0})
        if not doc:
            raise HTTPException(status_code=400, detail="Invalid institutional discount code")
        discount = int(doc["discount_amount"])

    reg = Registration(
        **input.model_dump(exclude={"discount_code"}),
        discount_code=code,
        discount_applied=discount,
        fee_due=max(0, BASE_FEE - discount),
    )
    doc = reg.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.registrations.insert_one(doc)
    await _sheets_append("Delegates", [
        doc["created_at"], reg.full_name, reg.email, reg.phone, reg.guardian_name, reg.guardian_phone,
        reg.institution, reg.committee_preference, reg.portfolio_preference, reg.portfolio_preference_alt,
        reg.committee_preference_2 or "", reg.portfolio_preference_2 or "",
        reg.discount_code or "", reg.fee_due, reg.payment_status,
    ])
    return reg


@api_router.get("/registrations", response_model=List[Registration])
async def list_registrations(limit: int = Query(50, ge=1, le=200)):
    regs = await db.registrations.find({}, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    for r in regs:
        if isinstance(r.get("created_at"), str):
            r["created_at"] = datetime.fromisoformat(r["created_at"])
    return regs


# ---------------- Google Sheets sync (admin-only) ----------------

def _flow():
    return Flow.from_client_config(
        {
            "web": {
                "client_id": GOOGLE_CLIENT_ID,
                "client_secret": GOOGLE_CLIENT_SECRET,
                "auth_uri": "https://accounts.google.com/o/oauth2/auth",
                "token_uri": "https://oauth2.googleapis.com/token",
            }
        },
        scopes=SHEETS_SCOPES,
        redirect_uri=SHEETS_REDIRECT_URI,
    )


@api_router.get("/sheets/status")
async def sheets_status():
    tok = await db.google_tokens.find_one({"_id": "sheets"}, {"_id": 0})
    if not tok:
        return {"configured": bool(GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET), "connected": False}
    return {
        "configured": True,
        "connected": True,
        "sheet_url": tok.get("sheet_url"),
        "connected_email": tok.get("email"),
    }


@api_router.get("/oauth/sheets/login")
async def sheets_login():
    if not (GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET and SHEETS_REDIRECT_URI):
        raise HTTPException(status_code=503, detail="Google Sheets is not configured yet")
    if await db.google_tokens.find_one({"_id": "sheets"}):
        raise HTTPException(status_code=400, detail="A Google Sheet is already connected. Disconnect it first.")
    flow = _flow()
    url, state = flow.authorization_url(access_type="offline", prompt="consent")
    await db.oauth_states.insert_one(
        {"state": state, "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat()}
    )
    return RedirectResponse(url)


@api_router.get("/oauth/sheets/callback")
async def sheets_callback(code: str, state: str):
    saved = await db.oauth_states.find_one({"state": state})
    if not saved:
        raise HTTPException(status_code=400, detail="Invalid or expired state")
    await db.oauth_states.delete_one({"state": state})

    flow = _flow()
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        flow.fetch_token(code=code)
    creds = flow.credentials

    required = {"https://www.googleapis.com/auth/spreadsheets"}
    granted = set(creds.scopes or [])
    if not required.issubset(granted):
        raise HTTPException(status_code=400, detail="Missing required Google Sheets permission")

    def _create_sheet():
        service = gbuild("sheets", "v4", credentials=creds)
        sheet = service.spreadsheets().create(
            body={
                "properties": {"title": "KVMUN 2027 — Registrations"},
                "sheets": [{"properties": {"title": "Delegates"}}, {"properties": {"title": "Campus Ambassadors"}}],
            },
            fields="spreadsheetId,spreadsheetUrl",
        ).execute()
        service.spreadsheets().values().update(
            spreadsheetId=sheet["spreadsheetId"], range="Delegates!A1",
            valueInputOption="RAW", body={"values": [DELEGATE_HEADERS]},
        ).execute()
        service.spreadsheets().values().update(
            spreadsheetId=sheet["spreadsheetId"], range="Campus Ambassadors!A1",
            valueInputOption="RAW", body={"values": [CA_HEADERS]},
        ).execute()
        return sheet

    def _get_email():
        oauth2 = gbuild("oauth2", "v2", credentials=creds)
        return oauth2.userinfo().get().execute().get("email", "")

    sheet = await asyncio.to_thread(_create_sheet)
    email = await asyncio.to_thread(_get_email)

    await db.google_tokens.update_one(
        {"_id": "sheets"},
        {
            "$set": {
                "access_token": creds.token,
                "refresh_token": creds.refresh_token,
                "token_uri": creds.token_uri,
                "expires_at": creds.expiry.isoformat() if creds.expiry else None,
                "spreadsheet_id": sheet["spreadsheetId"],
                "sheet_url": sheet["spreadsheetUrl"],
                "email": email,
            }
        },
        upsert=True,
    )
    return RedirectResponse("/admin?connected=1")


@api_router.delete("/sheets/connection")
async def sheets_disconnect():
    tok = await db.google_tokens.find_one({"_id": "sheets"})
    if not tok:
        return {"disconnected": False}
    def _revoke():
        creds = Credentials(
            token=tok["access_token"], refresh_token=tok.get("refresh_token"),
            token_uri=tok["token_uri"], client_id=GOOGLE_CLIENT_ID, client_secret=GOOGLE_CLIENT_SECRET,
        )
        creds.revoke(GoogleRequest())
    try:
        await asyncio.to_thread(_revoke)
    except Exception as exc:
        logger.warning("token revoke failed: %s", exc)
    await db.google_tokens.delete_one({"_id": "sheets"})
    return {"disconnected": True}


async def _sheets_append(tab: str, row: list) -> None:
    """Append one row to the connected sheet; never blocks or breaks a form submission."""
    try:
        tok = await db.google_tokens.find_one({"_id": "sheets"})
        if not tok:
            return
        creds = Credentials(
            token=tok["access_token"], refresh_token=tok.get("refresh_token"),
            token_uri=tok["token_uri"], client_id=GOOGLE_CLIENT_ID, client_secret=GOOGLE_CLIENT_SECRET,
        )
        expires = tok.get("expires_at")
        if expires:
            expires = datetime.fromisoformat(expires)
            if expires.tzinfo is None:
                expires = expires.replace(tzinfo=timezone.utc)
            if datetime.now(timezone.utc) >= expires and creds.refresh_token:
                def _refresh():
                    creds.refresh(GoogleRequest())
                    return creds.token, creds.expiry
                new_token, new_expiry = await asyncio.to_thread(_refresh)
                await db.google_tokens.update_one(
                    {"_id": "sheets"},
                    {"$set": {"access_token": new_token, "expires_at": new_expiry.isoformat() if new_expiry else None}},
                )

        def _append():
            service = gbuild("sheets", "v4", credentials=creds)
            service.spreadsheets().values().append(
                spreadsheetId=tok["spreadsheet_id"], range=f"{tab}!A1",
                valueInputOption="RAW", insertDataOption="INSERT_ROWS", body={"values": [row]},
            ).execute()
        await asyncio.to_thread(_append)
    except Exception as exc:
        logger.error("sheets append failed (%s): %s", tab, exc)


@api_router.post("/campus-ambassadors", response_model=CampusAmbassador)
async def create_campus_ambassador(input: CampusAmbassadorCreate):
    ca = CampusAmbassador(**input.model_dump())
    doc = ca.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.campus_ambassadors.insert_one(doc)
    await _sheets_append("Campus Ambassadors", [
        doc["created_at"], ca.full_name, ca.grade, ca.school, ca.phone, ca.email, ca.experience, ca.why_join,
    ])
    return ca


@api_router.get("/campus-ambassadors", response_model=List[CampusAmbassador])
async def list_campus_ambassadors(limit: int = Query(50, ge=1, le=200)):
    cas = await db.campus_ambassadors.find({}, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    for c in cas:
        if isinstance(c.get("created_at"), str):
            c["created_at"] = datetime.fromisoformat(c["created_at"])
    return cas


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def startup_tasks():
    app.state.index_task = asyncio.create_task(ensure_indexes())
    await seed_discount_codes()


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
