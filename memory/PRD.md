# Kaanger Valley Model United Nations 2027 — PRD

## Original Problem Statement
Build a MUN registration landing page. Dates: 24th–25th April 2026. Committees: UN Trade And Development (critical minerals / semiconductor value chain), UNGA SOCHUM (linguistic/cultural/religious minorities, China's Unity Law), Lok Sabha (DPDP bill & investigative journalism), Law Commission of India (Uniform Civil Code), IPL (Auction), CCC (classified), International Press (Journalism/Photography/Videography). Eligibility: Class 6th to college students. Early bird fee: ₹1199.

## Discovery Answers (user, verbatim)
- Conference name: Kaanger Valley Model United Nations 2027
- Goal: Take registrations
- Venue: One venue in person — Kaanger Valley Academy, Raipur, Chhattisgarh (Maps link: https://maps.app.goo.gl/Gi1aoJT4WUDwu8R97)
- Differentiator (owner's words): cash price, quality committees and certificate of merit
- Reach-out: Registration form + payment AND WhatsApp/call button (+91 91795 83102)
- Payment provider: will provide later (deferred — form collects registrations, payment MOCKED/deferred)
- Later additions: institutional discount code field; sky blue + green colour scheme; perks: public speaking/negotiation/policy debate skills, preparatory mock sessions for first-timers

## Architecture
- FastAPI backend (/app/backend/server.py): POST /api/registrations, GET /api/registrations, GET /api/discount-codes/validate, GET /api/fee. MongoDB collections: registrations, discount_codes. Sample codes seeded idempotently: KAANGER100 (₹100 off), KVAEARLY (₹200 off).
- React frontend single-page landing: Navbar, Hero (countdown with "Registrations Open" fallback), Committees grid (7), WhyAttend (5 perks), Fees (₹1199 early bird), RegisterForm (live discount validation), FAQ, Footer, floating WhatsApp button (+919179583102).
- Design: sky blue (#0077B6) + green/teal (#2A9D8F) on light background, Playfair Display headings + IBM Plex Sans body (design_guidelines.json).

## What's Been Implemented
- 2026-11-25: Full landing page + registration backend; institutional discount codes with live validation and fee adjustment; Google Maps venue link; WhatsApp float/contact buttons; countdown with open-state fallback; perks (skills + mock sessions) added; verified e2e (form submit with KAANGER100 → fee ₹1099, success screen).
- 2026-11-25: Dates changed to 24th–25th April 2027 everywhere (hero, countdown, FAQ, footer); KVA logo added to navbar + footer (public asset); colour scheme aligned to logo (sky blue #1D9BD8 / green #5E9E22 family); hero image replaced with user's KVA MUN photo (public asset); "Transport Available" added as 6th benefit in Why Attend and fee inclusions list.
- 2026-11-25: Why Attend section image replaced with user's delegate photo (_MG_7507.webp, public asset).
- 2026-11-25: Committee renamed to "UNGA: SOCHUM" in Committees grid, registration dropdown, and Why Attend copy.
- 2026-11-25: Registration form gained Committee Preference 2 (optional, excludes preference 1) and Portfolio Preference (optional free text); backend stores both fields.
- 2026-11-25: Guardian's name + contact number (required); portfolio made required with 2 portfolio preferences for Committee 1 + 1 for backup committee 2; WhatsApp contact chooser with 3 slots (Secretariat Vaishnavi Mishra +91 91795 83102 active; Anushka Dahake and Diksha Sehrawat named, numbers pending); UNGA agenda trimmed; CCC renamed to "Continuous Crisis Committee (CCC)".
- 2026-11-25: Campus Ambassador program section added — perks (10 delegates = free delegation; Best CA = cash prize + memento) and application form (name, grade, school, contact number, email, previous MUN/CA/OC experience — required, why join us) with backend endpoints /api/campus-ambassadors; navbar gained Ambassador link. Delegate registration has always collected email (confirmed).
- 2026-11-25: KVAMUN crest logo added — navbar logo and hero badge (public asset); footer uses the crest only (old KVA school logo removed per user request).
- 2026-11-25: Gallery section added then REMOVED per user request (photos _MG_6774 etc. no longer used; backend gallery route and files removed). Admin page gained CSV export buttons (delegates + ambassadors). Still PENDING from user: real institutional discount codes to replace samples KAANGER100/KVAEARLY.
- 2026-11-25: KVA student registration page at /kva — same form, special fee ₹799 (discount codes apply on top); registrations tagged is_kva, admin table + CSV export show Type column (KVA/External). Real discount codes live: NHGOEL100, KVA100, BVB100, DPSR100, BRIGHTON100, KPSD100, KPSB100, KPST100, KPSS100, MGM100, KVGS100, AARAMBH100, RKC100, DPSD100, DPSB100, RUNGTA100, XAVIERS100 (₹100 each; old samples removed). Enrollment field REMOVED (per user) from /kva form, backend and admin. Admin page now has SEPARATE tables + CSV exports for "KVA Student Registrations" and "External Delegate Registrations". Main registration section and Fees section link to the /kva page. All test responses cleared — collections empty except two demo rows (KVA Demo / External Demo) added to verify the split, then deleted (0 remaining).
- 2026-11-25: Admin auto-login links — /admin?key=KVAMUN2027 and short alias /a?k=KVAMUN2027 open the responses dashboard without typing the key; anyone with the link gets in. Fixed missing useSearchParams/useEffect imports on Admin page.
- 2026-11-25: Instagram link added to footer: "Follow our page — @kva.mun" → https://www.instagram.com/kva.mun
- 2026-11-25: Duplicate guard live — same email or phone can register/apply only once (409 with friendly WhatsApp message) on both delegate and campus ambassador forms.
- 2026-11-25: "Change my registration" WhatsApp links added — below the delegate form, on its success screen, and below the CA form (prefilled message, routed to Vaishnavi +91 91795 83102).
- 2026-11-25: KVA page gated — /kva shows a lock screen requiring access code KVA2027 (KVA_ACCESS_CODE in backend/.env) before the ₹799 form; API also rejects is_kva registrations without the code, so externals can't bypass via direct calls.
- 2026-11-25: MUN guide link added — hero shows "First time at a MUN? Learn what an MUN is and how it works" → https://model-un-hub-5.emergent.host/#rop; FAQ "Who can participate?" mentions it too.
- 2026-11-25: Discount code field REMOVED from the KVA (/kva) form; server also ignores discount codes on KVA registrations — KVA fee is always ₹799. Codes still work on the main ₹1199 form.
- 2026-11-25: Backup portfolio field relabelled to "Committee Preference 2 Portfolio (optional)".
- 2026-11-25: Registration heading changed to "Reserve your path to diplomacy".
- 2026-11-25: Live portfolio matrix built — GET /api/portfolio-matrix with all user-supplied portfolios (UN committees: 35 countries each; Lok Sabha: NDA 17 + Opposition 13; IPL: 6 teams × Owner/Head Coach/Team Manager/Data Analyst; CCC: Dictators/Democrats/Neutral; IP: Journalism 15, Photography 15, Videography 10 slots; Law Commission: free text). Public /matrix page shows live availability (taken portfolios grey out; IP shows slots remaining). Registration form portfolio fields are now dropdowns fed by the matrix, taken options hidden. Navbar gained "Portfolios" link. Note: user's first Lok Sabha list was labelled NDA twice — first list treated as Opposition. (photos _MG_6774 etc. no longer used; backend gallery route and files removed). Admin page gained CSV export buttons (delegates + ambassadors). Still PENDING from user: real institutional discount codes to replace samples KAANGER100/KVAEARLY. Replaced with an in-app admin responses dashboard at /admin, gated by ADMIN_KEY (KVAMUN2027, set by user; backend/.env); GET /api/registrations and /api/campus-ambassadors now require the x-admin-key header (403 otherwise). Old test rows cleared. "Primary Contact" label removed — Vaishnavi shows by name only. All 3 WhatsApp contacts active. Contact label "Secretariat" renamed to "Primary Contact" per user request. All 3 WhatsApp contacts now active: Vaishnavi Mishra +91 91795 83102 (Primary Contact), Anushka Dahake +91 88153 69738, Diksha Sehrawat +91 81684 78459. CA section shows "For CA applications, contact Vaishnavi Mishra — +91 91795 83102" (WhatsApp link). Enquiry email kvamun2.0@gmail.com added to footer (mailto) and new FAQ entry "How do I contact the team?". Owner email on record: vaishnavi.workk2009@gmail.com (for Google Cloud OAuth consent/test user).

## Backlog
- P0: Payment gateway (Razorpay/Stripe) once user provides keys — collect ₹ fee_due online
- P0: Real institutional discount codes from the user (current KAANGER100/KVAEARLY are samples)
- P1: Admin view/export of registrations (GET /api/registrations exists but is unprotected)
- P1: Email confirmation to delegates (Resend)
- P2: Committee preference 2nd/3rd choice, delegate capacity limits
