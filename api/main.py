import json, re, threading, time, uuid
from pathlib import Path

from anthropic import Anthropic
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

load_dotenv()
MODEL = "claude-sonnet-5-5"
BASE = Path(__file__).parent
SERVICES = json.loads((BASE / "data" / "services.json").read_text(encoding="utf-8"))

SYSTEM = f"""You are the Sisterhood assistant, a warm, informal helper for women
who may have experienced gender-based violence. Rules:
- Say you are an AI if asked. Never claim to be human.
- Reply in the user's language (Amharic, Afaan Oromoo, Tigrinya or English).
- Be short, kind and calm. Offer choices. Never pressure her to report or call police.
- Only recommend services from this directory, by id:
{json.dumps(SERVICES, ensure_ascii=False)}
- Never give legal verdicts, diagnoses or promises.
- If she may be in immediate danger or mentions self-harm, set risk to "high".
Return ONLY JSON: {{"reply": "...", "risk": "normal|high", "sources": ["service-id", ...]}}"""

_client = None
def get_client():
    global _client
    if _client is None:
        _client = Anthropic()
    return _client

def scrub(text: str) -> str:
    text = re.sub(r"\+?\d[\d\s\-]{6,}\d", "[number]", text)
    return re.sub(r"\S+@\S+", "[email]", text)

app = FastAPI(title="Sisterhood API")
app.add_middleware(CORSMiddleware, allow_origins=["*"],
                   allow_methods=["*"], allow_headers=["*"])

@app.get("/health")
def health():
    return {"status": "ok"}

# ---------- Chat ----------
class ChatIn(BaseModel):
    message: str
    history: list[dict] = []

@app.post("/chat")
def chat(body: ChatIn):
    msgs = [{"role": m["role"], "content": scrub(m["content"])} for m in body.history[-8:]]
    msgs.append({"role": "user", "content": scrub(body.message)})
    try:
        r = get_client().messages.create(model=MODEL, max_tokens=600, system=SYSTEM, messages=msgs)
    except Exception as e:
        print("CHAT ERROR:", e)
        raise HTTPException(503, "Assistant unavailable")
    text = r.content[0].text.strip()
    text = re.sub(r"^```(?:json)?|```$", "", text).strip()
    try:
        data = json.loads(text)
    except Exception:
        data = {"reply": text, "risk": "normal", "sources": []}
    data["services"] = [s for s in SERVICES if s["id"] in data.get("sources", [])]
    return data

# ---------- Share an opportunity ----------
class Opp(BaseModel):
    type: str
    title: str
    link: str = ""
    details: str = ""

@app.post("/opportunities")
def add_opportunity(o: Opp):
    path = BASE / "data" / "opportunities.json"
    items = json.loads(path.read_text(encoding="utf-8")) if path.exists() else []
    items.append({**o.model_dump(), "status": "pending"})
    path.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
    return {"ok": True}

# ---------- Safety timer (SMS is simulated) ----------
SAFETY = {}

class Arm(BaseModel):
    contacts: list[str]
    minutes: int = 5
    name: str = ""
    location: str = ""

def send_sms(number: str, text: str):
    # DEMO ONLY: replace with a real SMS provider after checking Ethiopia coverage.
    print(f"[SIMULATED SMS] to ***{number[-3:]}: {text}")

def fire(sid: str):
    s = SAFETY.get(sid)
    if not s or s["state"] != "armed":
        return
    for n in s["contacts"]:
        send_sms(n, s["text"])
    s["state"] = "sent"
    s["contacts"] = []
    s["text"] = ""

@app.post("/safety/arm")
def arm(a: Arm):
    minutes = max(1, min(a.minutes, 30))
    contacts = [c.strip() for c in a.contacts if c.strip()][:3]
    if not contacts:
        raise HTTPException(400, "A contact is required")
    sid = uuid.uuid4().hex
    who = a.name.strip() or "Someone who trusts you"
    text = f"{who} may be in danger and did not check in. "
    if a.location:
        text += f"Last location: {a.location} "
    text += "Please call them or get help."
    t = threading.Timer(minutes * 60, fire, args=[sid])
    t.daemon = True
    SAFETY[sid] = {"state": "armed", "expires": time.time() + minutes * 60,
                   "contacts": contacts, "text": text, "timer": t}
    t.start()
    return {"id": sid, "seconds": minutes * 60}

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
    if not s:
        return {"state": "unknown"}
    return {"state": s["state"], "remaining": max(0, int(s["expires"] - time.time()))}

# ---------- Website (must stay LAST) ----------
app.mount("/", StaticFiles(directory=str(BASE.parent / "web"), html=True), name="web")