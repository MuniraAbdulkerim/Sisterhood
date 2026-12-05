import base64, json, os, re, secrets, threading, time, urllib.error, urllib.parse, urllib.request, uuid
from datetime import date
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

BASE = Path(__file__).parent
load_dotenv(BASE / ".env")   # secrets live in api/.env, never in git
GEMINI_KEY = os.getenv("GEMINI_API_KEY", "")
# Tried in order. Change the first one in .env with GEMINI_MODEL=... if Google retires it.
MODELS = [m for m in [os.getenv("GEMINI_MODEL"), "gemini-3.5-flash-lite", "gemini-3.8-flash"] if m]
if not GEMINI_KEY:
    print("WARNING: GEMINI_API_KEY not found. Put it in api/.env, chat will not work without it.")

# Services with a real phone number only. Entries still marked TODO are never shown to her.
ALL_SERVICES = json.loads((BASE / "data" / "services.json").read_text(encoding="utf-8"))
SERVICES = [s for s in ALL_SERVICES if str(s.get("phone", "")).strip().upper() not in ("", "TODO")]

SYSTEM = f"""You are the Sisterhood assistant, a warm, informal helper for women
who may have experienced gender-based violence. Rules:
- Say you are an AI if asked. Never claim to be human.
- Reply in the user's language (Amharic, Afaan Oromoo, Tigrinya or English).
- Be short, kind and calm. Offer choices. Never pressure her to report or call police.
- Only recommend services from this directory, by id:
{json.dumps(SERVICES, ensure_ascii=False)}
- If nothing in the directory fits, say so honestly. Never invent an organisation or a phone number.
- Never give legal verdicts, diagnoses or promises.
- If she may be in immediate danger or mentions self-harm, set risk to "high".
Return ONLY JSON: {{"reply": "...", "risk": "normal|high", "sources": ["service-id", ...]}}"""

# ---------- Abuse protection ----------
HITS: dict = {}
HITS_LOCK = threading.Lock()
DAILY_CHAT_CAP = int(os.getenv("DAILY_CHAT_CAP", "1000"))   # protects your free quota or your wallet
DAILY = {"day": date.today(), "n": 0}

def client_ip(req: Request) -> str:
    if os.getenv("TRUST_PROXY") == "1":          # only turn on behind a host that sets X-Forwarded-For
        fwd = req.headers.get("x-forwarded-for", "")
        if fwd:
            return fwd.split(",")[0].strip()
    return req.client.host if req.client else "unknown"

def limit(req: Request, name: str, n: int, per: int = 60):
    """At most n calls per `per` seconds for each visitor."""
    key, now = (name, client_ip(req)), time.time()
    with HITS_LOCK:
        recent = [t for t in HITS.get(key, []) if now - t < per]
        if len(recent) >= n:
            HITS[key] = recent
            raise HTTPException(429, "Too many requests")
        recent.append(now)
        HITS[key] = recent
        if len(HITS) > 5000:                      # keep memory small
            for k in [k for k, v in HITS.items() if not v or now - v[-1] > 3600]:
                HITS.pop(k, None)

# ---------- Gemini ----------
SAFETY_OFF = [{"category": c, "threshold": "BLOCK_ONLY_HIGH"} for c in (
    "HARM_CATEGORY_HARASSMENT", "HARM_CATEGORY_HATE_SPEECH",
    "HARM_CATEGORY_SEXUALLY_EXPLICIT", "HARM_CATEGORY_DANGEROUS_CONTENT")]

def call_gemini(system: str, msgs: list) -> str:
    """msgs: [{"role": "user"|"assistant", "content": str}]. Returns the model text."""
    contents = []
    for m in msgs:
        role = "user" if m["role"] == "user" else "model"
        if contents and contents[-1]["role"] == role:      # Gemini likes alternating turns
            contents[-1]["parts"][0]["text"] += "\n" + m["content"]
        else:
            contents.append({"role": role, "parts": [{"text": m["content"]}]})
    body = json.dumps({
        "systemInstruction": {"parts": [{"text": system}]},
        "contents": contents,
        "generationConfig": {"maxOutputTokens": 2500, "temperature": 0.7,
                             "responseMimeType": "application/json"},
        "safetySettings": SAFETY_OFF,   # default filters can block talk about abuse, which is her whole topic
    }).encode("utf-8")
    last = None
    for model in MODELS:
        req = urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
            data=body, method="POST",
            headers={"Content-Type": "application/json", "x-goog-api-key": GEMINI_KEY})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                data = json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            last = f"{model}: HTTP {e.code} {e.read().decode('utf-8', 'replace')[:300]}"
            print("GEMINI ERROR:", last)
            continue                      # try the next model
        except Exception as e:
            last = f"{model}: {e!r}"
            print("GEMINI ERROR:", last)
            continue
        parts = ((data.get("candidates") or [{}])[0].get("content") or {}).get("parts") or []
        text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
        if text.strip():
            return text
        print("GEMINI EMPTY:", model, json.dumps(data)[:300])   # blocked or empty
        return ""
    raise RuntimeError(last or "no model worked")

def scrub(text: str) -> str:
    text = re.sub(r"\+?\d[\d\s\-]{6,}\d", "[number]", text)
    return re.sub(r"\S+@\S+", "[email]", text)

# ---------- App ----------
# Same-origin needs no CORS at all. These are only for Live Server style local testing.
ORIGINS = ["http://127.0.0.1:8000", "http://localhost:8000",
           "http://127.0.0.1:5500", "http://localhost:5500"]
ORIGINS += [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()]

app = FastAPI(title="Sisterhood API")
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS,
                   allow_methods=["GET", "POST"], allow_headers=["Content-Type"])

@app.get("/health")
def health():
    return {"status": "ok", "chat_key_set": bool(GEMINI_KEY), "sms_live": SMS_LIVE, "telebirr_live": TELEBIRR_LIVE}

# ---------- Chat ----------
FALLBACK = "I'm here. I had a little trouble answering just now. Can you say that again?"

class ChatIn(BaseModel):
    message: str = Field(max_length=2000)
    history: list[dict] = Field(default=[], max_length=20)
    lang: str = Field(default="en", max_length=8)

def clean_history(history):
    out = []
    for m in history[-8:]:
        role, content = m.get("role"), m.get("content")
        if role in ("user", "assistant") and isinstance(content, str) and content.strip():
            out.append({"role": role, "content": scrub(content[:2000])})
    while out and out[0]["role"] != "user":      # the conversation has to start with the user
        out.pop(0)
    return out

def parse_reply(text: str) -> dict:
    """The model is asked for JSON but sometimes adds words or code fences around it."""
    text = text.strip()
    text = re.sub(r"^```(?:json)?\s*|\s*```$", "", text).strip()
    candidates = [text]
    a, b = text.find("{"), text.rfind("}")
    if a != -1 and b > a:
        candidates.append(text[a:b + 1])
    for c in candidates:
        try:
            d = json.loads(c)
            if isinstance(d, dict) and isinstance(d.get("reply"), str):
                return d
        except Exception:
            pass
    if text.startswith("{") or '"reply"' in text:   # broken JSON: never show that to her
        m = re.search(r'"reply"\s*:\s*"((?:[^"\\]|\\.)*)', text)
        if m:
            try:
                return {"reply": json.loads('"' + m.group(1) + '"'), "risk": "normal", "sources": []}
            except Exception:
                pass
        return {"reply": FALLBACK, "risk": "normal", "sources": []}
    return {"reply": text, "risk": "normal", "sources": []}

@app.post("/chat")
def chat(body: ChatIn, request: Request):
    limit(request, "chat", 20, 60)
    today = date.today()
    with HITS_LOCK:
        if DAILY["day"] != today:
            DAILY["day"], DAILY["n"] = today, 0
        DAILY["n"] += 1
        over = DAILY["n"] > DAILY_CHAT_CAP
    if over:
        print("DAILY CHAT CAP reached")
        raise HTTPException(503, "Assistant is busy")
    msgs = clean_history(body.history)
    msgs.append({"role": "user", "content": scrub(body.message)})
    system = SYSTEM + f"\nThe app language is set to: {body.lang}. If she writes in another language, follow her."
    try:
        text = call_gemini(system, msgs)
    except Exception as e:
        print("CHAT ERROR:", repr(e))
        raise HTTPException(503, "Assistant unavailable")
    if not text.strip():
        text = json.dumps({"reply": FALLBACK, "risk": "normal", "sources": []})
    data = parse_reply(text)
    risk = "high" if data.get("risk") == "high" else "normal"
    ids = data.get("sources") if isinstance(data.get("sources"), list) else []
    return {"reply": data["reply"], "risk": risk,
            "services": [s for s in SERVICES if s["id"] in ids]}

# ---------- Share an opportunity ----------
OPP_FILE = BASE / "data" / "opportunities.json"
OPP_LOCK = threading.Lock()

class Opp(BaseModel):
    type: str = Field(max_length=30)
    title: str = Field(min_length=1, max_length=120)
    link: str = Field(default="", max_length=300)
    details: str = Field(default="", max_length=1500)

def read_opps():
    return json.loads(OPP_FILE.read_text(encoding="utf-8")) if OPP_FILE.exists() else []

@app.post("/opportunities")
def add_opportunity(o: Opp, request: Request):
    limit(request, "opp", 5, 600)
    with OPP_LOCK:
        items = read_opps()
        if len(items) >= 2000:
            raise HTTPException(503, "Inbox is full")
        items.append({**o.model_dump(), "status": "pending", "received": int(time.time())})
        OPP_FILE.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
    return {"ok": True}

@app.get("/admin/opportunities")
def review_opportunities(x_admin_token: str = Header(default="")):
    """Moderator view. Off unless ADMIN_TOKEN is set in .env. Send it in the X-Admin-Token header."""
    token = os.getenv("ADMIN_TOKEN", "")
    if not token or not secrets.compare_digest(x_admin_token, token):
        raise HTTPException(404, "Not found")
    with OPP_LOCK:
        return [{"n": i, **item} for i, item in enumerate(read_opps())]

# ---------- Safety timer ----------
# Real SMS. Put ONE provider's keys in api/.env (see the list below). With none set, NOTHING is sent
# and the app tells her plainly that it is a demo.
#   Twilio:           TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM (your number, or a Messaging Service SID starting MG)
#   Africa's Talking: AT_USERNAME, AT_API_KEY, and optionally AT_SENDER_ID  (AT_USERNAME=sandbox uses their test mode)
# Always check that the provider can deliver to Ethiopian numbers before you rely on it.
TWILIO_SID = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_FROM = os.getenv("TWILIO_FROM", "")
AT_USER = os.getenv("AT_USERNAME", "")
AT_KEY = os.getenv("AT_API_KEY", "")
AT_FROM = os.getenv("AT_SENDER_ID", "")
USE_TWILIO = bool(TWILIO_SID and TWILIO_TOKEN and TWILIO_FROM)
USE_AT = bool(AT_USER and AT_KEY)
SMS_LIVE = USE_TWILIO or USE_AT
SAFETY: dict = {}
MAP_PREFIX = "https://www.google.com/maps?q="

class Arm(BaseModel):
    contacts: list[str] = Field(max_length=3)
    minutes: int = 5
    name: str = Field(default="", max_length=30)
    location: str = Field(default="", max_length=200)

def norm_number(c: str) -> str:
    """0911234567 -> +251911234567, 251911234567 -> +251911234567, 00251... -> +251..."""
    c = re.sub(r"[\s\-()]", "", c.strip())
    if c.startswith("00"):
        return "+" + c[2:]
    if c.startswith("0"):
        return "+251" + c[1:]
    if re.fullmatch(r"[79]\d{8}", c):          # Ethiopian mobile typed without the 0
        return "+251" + c
    return c if c.startswith("+") else "+" + c

def send_sms(number: str, text: str):
    """Raises on ANY failure, so fire() can never claim 'sent' for a text that did not go."""
    if not SMS_LIVE:
        print(f"[DEMO, NOTHING SENT] SMS to ***{number[-3:]}: {text}")
        return
    if USE_TWILIO:
        form = {"To": number, "Body": text}
        form["MessagingServiceSid" if TWILIO_FROM.startswith("MG") else "From"] = TWILIO_FROM
        auth = base64.b64encode(f"{TWILIO_SID}:{TWILIO_TOKEN}".encode()).decode()
        req = urllib.request.Request(
            f"https://api.twilio.com/2010-04-01/Accounts/{TWILIO_SID}/Messages.json",
            data=urllib.parse.urlencode(form).encode(), method="POST",
            headers={"Authorization": "Basic " + auth})
        with urllib.request.urlopen(req, timeout=20) as r:      # HTTP errors raise
            r.read()
        return
    form = {"username": AT_USER, "to": number, "message": text}
    if AT_FROM:
        form["from"] = AT_FROM
    host = "api.sandbox.africastalking.com" if AT_USER == "sandbox" else "api.africastalking.com"
    req = urllib.request.Request(
        f"https://{host}/version1/messaging",
        data=urllib.parse.urlencode(form).encode(), method="POST",
        headers={"apiKey": AT_KEY, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=20) as r:
        data = json.loads(r.read().decode("utf-8", "replace"))
    recips = (data.get("SMSMessageData") or {}).get("Recipients") or []
    if not recips or any(x.get("statusCode") not in (100, 101, 102) for x in recips):
        raise RuntimeError("Africa's Talking did not accept the message")

def fire(sid: str):
    s = SAFETY.get(sid)
    if not s or s["state"] != "armed":
        return
    sent = 0
    for n in s["contacts"]:                    # try every number, one bad number must not block the rest
        try:
            send_sms(n, s["text"])
            sent += 1
        except Exception as e:
            print(f"SMS ERROR to ***{n[-3:]}:", repr(e))
    s["state"] = "sent" if sent else "failed"  # never claim "sent" if nothing went out
    s["contacts"] = []                         # forget numbers as soon as we are done
    s["text"] = ""

def tidy_safety():
    now = time.time()
    for k in [k for k, v in SAFETY.items() if v["state"] != "armed" and now - v["expires"] > 3600]:
        SAFETY.pop(k, None)

@app.post("/safety/arm")
def arm(a: Arm, request: Request):
    limit(request, "arm", 5, 600)
    tidy_safety()
    if sum(1 for v in SAFETY.values() if v["state"] == "armed") >= 200:
        raise HTTPException(503, "Busy")
    minutes = max(1, min(a.minutes, 30))
    contacts = []
    for c in a.contacts:
        if not c.strip():
            continue
        c = norm_number(c)
        if not re.fullmatch(r"\+\d{7,15}", c):
            raise HTTPException(400, "Check the phone number")
        contacts.append(c)
    if not contacts:
        raise HTTPException(400, "A contact is required")
    loc = a.location.strip()
    if loc and not loc.startswith(MAP_PREFIX):
        loc = ""
    sid = uuid.uuid4().hex
    who = a.name.strip() or "Someone who trusts you"
    text = f"{who} may be in danger and did not check in. "
    if loc:
        text += f"Last location: {loc} "
    text += "Please call them or get help."
    t = threading.Timer(minutes * 60, fire, args=[sid])
    t.daemon = True
    SAFETY[sid] = {"state": "armed", "expires": time.time() + minutes * 60,
                   "contacts": contacts, "text": text, "timer": t}
    t.start()
    return {"id": sid, "seconds": minutes * 60, "live": SMS_LIVE}

@app.post("/safety/checkin/{sid}")
def checkin(sid: str):
    s = SAFETY.get(sid)
    if s and s["state"] == "armed":
        s["timer"].cancel()
        s["state"] = "cancelled"
        s["contacts"] = []
        s["text"] = ""
    return {"ok": True}

@app.get("/safety/status/{sid}")
def safety_status(sid: str):
    s = SAFETY.get(sid)
    if not s:     # the server restarted or forgot it: the app must tell her the timer is gone
        return {"state": "unknown", "live": SMS_LIVE}
    return {"state": s["state"], "live": SMS_LIVE, "remaining": max(0, int(s["expires"] - time.time()))}

# ---------- Donations (Telebirr) ----------
# TELEBIRR_LIVE stays False until charge_telebirr() really takes money. While it is False NO money moves,
# and the app tells her plainly that it is a demo. Real Telebirr needs a merchant agreement with
# Ethio telecom (app id and keys). Write the call inside charge_telebirr() once you have them.
TELEBIRR_LIVE = False
DONS: dict = {}
LEDGER_FILE = BASE / "data" / "ledger.json"   # only amounts, dates and payouts. Never phone numbers.
LEDGER_LOCK = threading.Lock()

class DonStart(BaseModel):
    amount: int = Field(ge=10, le=50000)
    phone: str = Field(max_length=20)

class DonConfirm(BaseModel):
    id: str = Field(max_length=64)
    code: str = Field(max_length=10)

def charge_telebirr(phone: str, amount: int, ref: str):
    """Raise on ANY failure. Only return normally when the money was really taken."""
    raise NotImplementedError("Connect the Telebirr merchant API here before setting TELEBIRR_LIVE = True")

def read_ledger():
    try:
        return json.loads(LEDGER_FILE.read_text(encoding="utf-8")) if LEDGER_FILE.exists() else []
    except Exception:
        return []

def add_ledger(entry: dict):
    with LEDGER_LOCK:
        items = read_ledger()
        items.append(entry)
        LEDGER_FILE.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")

@app.post("/donate/start")
def donate_start(d: DonStart, request: Request):
    limit(request, "donate", 5, 600)
    phone = norm_number(d.phone)
    if not re.fullmatch(r"\+251[79]\d{8}", phone):
        raise HTTPException(400, "Check the phone number")
    now = time.time()
    for k in [k for k, v in DONS.items() if now > v["exp"]]:
        DONS.pop(k, None)
    code = f"{secrets.randbelow(10**6):06d}"
    did = uuid.uuid4().hex
    DONS[did] = {"phone": phone, "amount": d.amount, "code": code, "exp": now + 300, "tries": 0}
    try:
        send_sms(phone, f"Your donation code is {code}. Do not share it with anyone.")
    except Exception as e:
        print("OTP SMS ERROR:", repr(e))
        DONS.pop(did, None)
        raise HTTPException(503, "Could not send the code")
    out = {"id": did, "demo": not TELEBIRR_LIVE}
    if not SMS_LIVE and not TELEBIRR_LIVE:      # test mode only: no SMS provider yet, so show the code on screen
        out["demo_code"] = code
    return out

@app.post("/donate/confirm")
def donate_confirm(c: DonConfirm, request: Request):
    limit(request, "donate2", 10, 600)
    d = DONS.get(c.id)
    if not d or time.time() > d["exp"]:
        DONS.pop(c.id, None)
        raise HTTPException(410, "Code expired")
    d["tries"] += 1
    if d["tries"] > 5:
        DONS.pop(c.id, None)
        raise HTTPException(429, "Too many tries")
    if not secrets.compare_digest(c.code.strip(), d["code"]):
        raise HTTPException(400, "Wrong code")
    DONS.pop(c.id, None)                        # a code works once
    if not TELEBIRR_LIVE:
        return {"state": "demo"}                # nothing was charged, and we say so
    try:
        charge_telebirr(d["phone"], d["amount"], c.id)
    except Exception as e:
        print("TELEBIRR ERROR:", repr(e))
        return {"state": "failed"}              # never say "paid" if it was not
    add_ledger({"type": "in", "date": date.today().isoformat(), "amount": d["amount"]})
    return {"state": "paid"}

@app.get("/ledger")
def ledger():
    items = read_ledger()
    got = sum(int(i.get("amount", 0)) for i in items if i.get("type") == "in")
    out = [i for i in items if i.get("type") == "out"]
    return {"live": TELEBIRR_LIVE, "received": got,
            "paid_out": sum(int(i.get("amount", 0)) for i in out),
            "payouts": [{"date": str(i.get("date", "")), "amount": int(i.get("amount", 0)),
                         "to": str(i.get("to", ""))[:80], "purpose": str(i.get("purpose", ""))[:120]}
                        for i in out][-50:][::-1]}

# ---------- Website (must stay LAST) ----------
app.mount("/", StaticFiles(directory=str(BASE.parent / "web"), html=True), name="web")