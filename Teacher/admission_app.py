import json
import random
import uuid
import time
from pathlib import Path
from typing import Optional, Dict
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Optional TF-IDF
try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    SKLEARN_AVAILABLE = True
except Exception:
    TfidfVectorizer = None
    SKLEARN_AVAILABLE = False

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
QUESTIONS_FILE = DATA_DIR / "questions.json"
CHAPTERS_FILE = DATA_DIR / "chapters.json"
USERS_FILE = DATA_DIR / "users.json"
SESSIONS_FILE = DATA_DIR / "sessions.json"
MOVING_WINDOW = 5

app = FastAPI(title="Admission Mini API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _load_json(p: Path):
    try:
        return json.loads(p.read_text())
    except Exception:
        return None


def _save_json(p: Path, d):
    p.write_text(json.dumps(d, indent=2, ensure_ascii=False))


@app.get("/api/streams")
async def get_streams():
    return {"streams": ["BUET", "Dhaka University Ka-Unit", "Medical Admission"]}


class QuizStartRequest(BaseModel):
    user_id: Optional[str] = None
    stream: Optional[str] = None


class QuizSubmitRequest(BaseModel):
    session_id: str
    user_id: str
    answers: Dict[str, int]


@app.post("/api/quiz/start")
async def quiz_start(req: QuizStartRequest):
    data = _load_json(QUESTIONS_FILE) or {"questions": []}
    qs = data.get("questions", [])
    if req.stream:
        qs = [q for q in qs if (not q.get("streams") or req.stream in q.get("streams"))]
    random.shuffle(qs)
    selected = qs[:5]
    client_qs = [{"id": q.get("id"), "question": q.get("question"), "choices": q.get("choices", []), "topic": q.get("topic_path")} for q in selected]
    sessions = _load_json(SESSIONS_FILE) or {"sessions": {}}
    sid = uuid.uuid4().hex
    sessions.setdefault("sessions", {})[sid] = {"question_ids": [q.get("id") for q in selected], "created_at": time.time()}
    _save_json(SESSIONS_FILE, sessions)
    return {"session_id": sid, "questions": client_qs}


@app.post("/api/quiz/submit")
async def quiz_submit(req: QuizSubmitRequest):
    sessions = _load_json(SESSIONS_FILE) or {"sessions": {}}
    sess = sessions.get("sessions", {}).get(req.session_id)
    if not sess:
        raise HTTPException(status_code=400, detail="Invalid session")
    qdata = _load_json(QUESTIONS_FILE) or {"questions": []}
    qmap = {q.get("id"): q for q in qdata.get("questions", [])}
    correct = 0
    total = 0
    topic_updates = {}
    for qid in sess.get("question_ids", []):
        q = qmap.get(qid)
        if not q: continue
        total += 1
        submitted = req.answers.get(qid)
        is_correct = submitted is not None and int(submitted) == int(q.get("answer_index"))
        if is_correct: correct += 1
        topic = q.get("topic_path") or "unknown"
        t = topic_updates.setdefault(topic, {"correct": 0, "total": 0})
        t["total"] += 1
        if is_correct: t["correct"] += 1
    pct = 0 if total==0 else round(100*correct/total,2)

    users = _load_json(USERS_FILE) or {"users": {}}
    up = users.get("users", {}).get(req.user_id, {"id": req.user_id, "moving_scores": [], "knowledge_graph": {}})
    up.setdefault("moving_scores", []).append(pct)
    up["moving_scores"] = up["moving_scores"][-MOVING_WINDOW:]
    for topic, vals in topic_updates.items():
        kg = up.setdefault("knowledge_graph", {}).setdefault(topic, {"correct": 0, "total": 0})
        kg["correct"] += vals.get("correct",0)
        kg["total"] += vals.get("total",0)
    users.setdefault("users", {})[req.user_id] = up
    _save_json(USERS_FILE, users)
    moving_avg = sum(up.get("moving_scores", []))/max(1,len(up.get("moving_scores", [])))
    constraints = []
    if moving_avg < 40: constraints.append("Simpler_Analogy_Bangla")
    weak_topics = []
    for topic, vals in up.get("knowledge_graph", {}).items():
        if vals.get("total",0)==0: continue
        s = 100*vals.get("correct",0)/vals.get("total",1)
        if s < 60: weak_topics.append({"topic":topic,"score":round(s,2)})
    sessions.get("sessions", {}).pop(req.session_id, None)
    _save_json(SESSIONS_FILE, sessions)
    return {"percentage": pct, "moving_average": round(moving_avg,2), "prompt_constraints": constraints, "weak_topics": weak_topics}


@app.get("/api/chapters")
async def list_chapters():
    data = _load_json(CHAPTERS_FILE) or {"chapters": []}
    return {"chapters": [{"id": c.get("id"), "title": c.get("title")} for c in data.get("chapters", [])]}


@app.get("/api/chapters/{chapter_id}/search")
async def chapter_search(chapter_id: str, q: Optional[str] = None):
    data = _load_json(CHAPTERS_FILE) or {"chapters": []}
    chap = next((c for c in data.get("chapters", []) if c.get("id")==chapter_id), None)
    if not chap: raise HTTPException(status_code=404, detail="Not found")
    paras = chap.get("paragraphs", [])
    if not q: return {"results": paras[:3]}
    if not SKLEARN_AVAILABLE:
        matches = [p for p in paras if q.lower() in p.lower()][:3]
        return {"results": matches}
    vec = TfidfVectorizer().fit(paras)
    paras_tfidf = vec.transform(paras)
    qv = vec.transform([q])
    import numpy as np
    sims = (paras_tfidf @ qv.T).toarray().ravel()
    idxs = list(np.argsort(-sims)[:3])
    results = [paras[i] for i in idxs if sims[i]>0]
    return {"results": results}
