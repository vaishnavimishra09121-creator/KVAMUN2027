import asyncio
from contextlib import suppress
from fastapi import FastAPI, APIRouter, Query, HTTPException, Request
from fastapi.responses import FileResponse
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
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

BASE_FEE = 1199
KVA_FEE = 799

ADMIN_KEY = os.environ.get("ADMIN_KEY", "")
KVA_ACCESS_CODE = os.environ.get("KVA_ACCESS_CODE", "")

UN_COUNTRIES = [
    "USA", "UK", "France", "China", "Russia", "Japan", "South Korea", "Indonesia",
    "Malaysia", "Australia", "Brazil", "Argentina", "Norway", "Sweden", "Venezuela",
    "Saudi Arabia", "U.A.E", "Israel", "Syria", "Iran", "Iceland", "Pakistan",
    "India", "Myanmar", "Sri Lanka", "Germany", "Spain", "Italy", "Ukraine",
    "Mexico", "Nigeria", "South Africa", "Kenya", "Egypt", "Yemen",
]

IPL_ROLES = ["Owner", "Head Coach", "Team Manager", "Data Analyst"]
IPL_TEAMS = ["RCB", "MI", "CSK", "DC", "KNR", "RR"]

CCC_GROUPS = {
    "Dictators": ["Adolf Hitler", "Benito Mussolini", "Joseph Stalin", "Mao Zedong",
                  "Kim Jong Un", "Muammar Gaddafi", "Che Guevara", "Saddam Hussain"],
    "Democrats": ["Jawaharlal Nehru", "Nelson Mandela", "Aung San Kyi", "Winston Churchill",
                  "Abraham Lincoln", "Barak Obama", "Zohran Mamdani", "Mujibur Rehman"],
    "Neutral": ["Indira Gandhi", "Narendra Modi", "Margaret Thatcher", "Veer Savarkar",
                "Ayatollah Khomeni"],
}

LOK_SABHA_GROUPS = {
    "NDA": ["Narendra Modi", "Amit Shah", "Rajnath Singh", "Nirmala Sitharaman", "Annapurna Devi",
            "Prahlad Joshi", "Kirren Rijiju", "Dharmendra Pradhan", "Hardeep Singh Puri",
            "Anurag Thakur", "Chirag Paswan", "Tejasvi Surya", "Nitin Gadkari",
            "Brigmohan Agarwal", "Jyotiraditya Scindia", "Arjun Ram Meghwal", "Shivraj Singh Chauhan"],
    "Opposition": ["Rahul Gandhi", "Priyanka Gandhi", "K.C Venugopal", "Gaurav Gogoi",
                   "Shashi Tharoor", "Assauddin Owaisi", "Akhilesh Yadav", "Dimple Yadav",
                   "Mahua Moitra", "Abhishek Banerjee", "Supriya Sule", "Kanimozhi Karunanidhi",
                   "Kalyan Banerjee"],
}

IP_SLOTS = {"Journalism": 15, "Photography": 15, "Videography": 10}

PORTFOLIO_MATRIX = {
    "UN Trade And Development": [{"group": "Countries", "items": [{"name": c} for c in UN_COUNTRIES]}],
    "UNGA: SOCHUM": [{"group": "Countries", "items": [{"name": c} for c in UN_COUNTRIES]}],
    "Lok Sabha": [
        {"group": g, "items": [{"name": n} for n in names]} for g, names in LOK_SABHA_GROUPS.items()
    ],
    "IPL Auction": [
        {"group": team, "items": [{"name": f"{team} — {role}"} for role in IPL_ROLES]}
        for team in IPL_TEAMS
    ],
    "Continuous Crisis Committee (CCC)": [
        {"group": g, "items": [{"name": n} for n in names]} for g, names in CCC_GROUPS.items()
    ],
    "International Press": [
        {"group": "Press Corps", "items": [{"name": role, "slots": slots} for role, slots in IP_SLOTS.items()]}
    ],
}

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
    """Institutional codes (idempotent)."""
    samples = [
        {"code": "NHGOEL100", "discount_amount": 100, "description": "NH Goel - Rs 100 off"},
        {"code": "KVA100", "discount_amount": 100, "description": "KVA - Rs 100 off"},
        {"code": "BVB100", "discount_amount": 100, "description": "BVB - Rs 100 off"},
        {"code": "DPSR100", "discount_amount": 100, "description": "DPS Raipur - Rs 100 off"},
        {"code": "BRIGHTON100", "discount_amount": 100, "description": "Brighton - Rs 100 off"},
        {"code": "KPSD100", "discount_amount": 100, "description": "KPS D - Rs 100 off"},
        {"code": "KPSB100", "discount_amount": 100, "description": "KPS B - Rs 100 off"},
        {"code": "KPST100", "discount_amount": 100, "description": "KPS T - Rs 100 off"},
        {"code": "KPSS100", "discount_amount": 100, "description": "KPS S - Rs 100 off"},
        {"code": "MGM100", "discount_amount": 100, "description": "MGM - Rs 100 off"},
        {"code": "KVGS100", "discount_amount": 100, "description": "KVGS - Rs 100 off"},
        {"code": "AARAMBH100", "discount_amount": 100, "description": "Aarambh - Rs 100 off"},
        {"code": "RKC100", "discount_amount": 100, "description": "RKC - Rs 100 off"},
        {"code": "DPSD100", "discount_amount": 100, "description": "DPS D - Rs 100 off"},
        {"code": "DPSB100", "discount_amount": 100, "description": "DPS B - Rs 100 off"},
        {"code": "RUNGTA100", "discount_amount": 100, "description": "Rungta - Rs 100 off"},
        {"code": "XAVIERS100", "discount_amount": 100, "description": "Xaviers - Rs 100 off"},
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
    is_kva: bool = False
    kva_access: Optional[str] = Field(default=None, max_length=40)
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
    is_kva: bool = False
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
    return {"base_fee": BASE_FEE, "kva_fee": KVA_FEE, "currency": "INR", "label": "Early Bird"}


@api_router.get("/discount-codes/validate")
async def validate_discount_code(code: str = Query(min_length=2, max_length=40), kva: bool = False):
    base = KVA_FEE if kva else BASE_FEE
    doc = await db.discount_codes.find_one(
        {"code": code.strip().upper()}, {"_id": 0}
    )
    if not doc:
        return {"valid": False, "discount_amount": 0, "fee_due": base}
    fee_due = max(0, base - int(doc["discount_amount"]))
    return {
        "valid": True,
        "discount_amount": int(doc["discount_amount"]),
        "fee_due": fee_due,
        "code": doc["code"],
    }


@api_router.get("/portfolio-matrix")
async def portfolio_matrix():
    """Live portfolio availability: a portfolio is taken once any registration prefers it."""
    taken = {}
    regs = await db.registrations.find({}, {"_id": 0, "committee_preference": 1, "portfolio_preference": 1,
                                            "portfolio_preference_alt": 1, "committee_preference_2": 1,
                                            "portfolio_preference_2": 1}).to_list(1000)
    for r in regs:
        pairs = [
            (r.get("committee_preference"), r.get("portfolio_preference")),
            (r.get("committee_preference"), r.get("portfolio_preference_alt")),
            (r.get("committee_preference_2"), r.get("portfolio_preference_2")),
        ]
        for committee, portfolio in pairs:
            if committee and portfolio:
                key = (committee, portfolio.strip())
                taken[key] = taken.get(key, 0) + 1

    committees = []
    for name, groups in PORTFOLIO_MATRIX.items():
        out_groups = []
        for g in groups:
            items = []
            for item in g["items"]:
                count = taken.get((name, item["name"]), 0)
                if "slots" in item:
                    items.append({"name": item["name"], "slots": item["slots"],
                                  "taken": count, "remaining": max(0, item["slots"] - count)})
                else:
                    items.append({"name": item["name"], "taken": count > 0})
            out_groups.append({"group": g["group"], "items": items})
        committees.append({"name": name, "groups": out_groups})
    return {"committees": committees}


@api_router.get("/kva/verify")
async def kva_verify(code: str = Query(min_length=2, max_length=40)):
    return {"valid": code.strip().upper() == KVA_ACCESS_CODE}


@api_router.post("/registrations", response_model=Registration)
async def create_registration(input: RegistrationCreate):
    if input.committee_preference_2 and not (input.portfolio_preference_2 or "").strip():
        raise HTTPException(status_code=400, detail="Portfolio preference is required for your backup committee")
    existing = await db.registrations.find_one(
        {"$or": [{"email": input.email.lower()}, {"phone": input.phone.strip()}]}, {"_id": 1}
    )
    if existing:
        raise HTTPException(
            status_code=409,
            detail="This email or phone number is already registered. Contact us on WhatsApp if you need changes.",
        )
    if input.is_kva and (input.kva_access or "").strip().upper() != KVA_ACCESS_CODE:
        raise HTTPException(status_code=403, detail="Invalid KVA student access code")
    discount = 0
    code = None
    if input.discount_code and input.discount_code.strip() and not input.is_kva:
        code = input.discount_code.strip().upper()
        doc = await db.discount_codes.find_one({"code": code}, {"_id": 0})
        if not doc:
            raise HTTPException(status_code=400, detail="Invalid institutional discount code")
        discount = int(doc["discount_amount"])

    reg = Registration(
        **input.model_dump(exclude={"discount_code"}),
        discount_code=code,
        discount_applied=discount,
        fee_due=max(0, (KVA_FEE if input.is_kva else BASE_FEE) - discount),
    )
    doc = reg.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.registrations.insert_one(doc)
    return reg


@api_router.get("/registrations", response_model=List[Registration])
async def list_registrations(request: Request, limit: int = Query(50, ge=1, le=200)):
    require_admin(request)
    regs = await db.registrations.find({}, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    for r in regs:
        if isinstance(r.get("created_at"), str):
            r["created_at"] = datetime.fromisoformat(r["created_at"])
    return regs


# ---------------- Admin protection ----------------

def require_admin(request: Request, key: Optional[str] = None) -> None:
    provided = key or request.headers.get("x-admin-key", "")
    if not ADMIN_KEY or provided != ADMIN_KEY:
        raise HTTPException(status_code=403, detail="Admin access only")


@api_router.post("/campus-ambassadors", response_model=CampusAmbassador)
async def create_campus_ambassador(input: CampusAmbassadorCreate):
    existing = await db.campus_ambassadors.find_one(
        {"$or": [{"email": input.email.lower()}, {"phone": input.phone.strip()}]}, {"_id": 1}
    )
    if existing:
        raise HTTPException(
            status_code=409,
            detail="This email or phone number has already applied. Contact us on WhatsApp if you need changes.",
        )
    ca = CampusAmbassador(**input.model_dump())
    doc = ca.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.campus_ambassadors.insert_one(doc)
    return ca


@api_router.get("/campus-ambassadors", response_model=List[CampusAmbassador])
async def list_campus_ambassadors(request: Request, limit: int = Query(50, ge=1, le=200)):
    require_admin(request)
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
