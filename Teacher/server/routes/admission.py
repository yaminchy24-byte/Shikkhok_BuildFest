from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import random
import uuid
import time
import numpy as np
from ..utils.data import (
    QUESTIONS_FILE,
    CHAPTERS_FILE,
    USERS_FILE,
    SESSIONS_FILE,
    load_json,
    save_json,
    MOVING_WINDOW,
    CHAPTERS_CACHE,
    CHAPTER_VECTORIZERS,
    SKLEARN_AVAILABLE,
)

router = APIRouter(prefix="/api")


class QuizStartRequest(BaseModel):
    user_id: str | None = None
    stream: str | None = None


class QuizSubmitRequest(BaseModel):
    session_id: str
    user_id: str
    answers: dict


@router.post("/quiz/start")
async def quiz_start(req: QuizStartRequest):
    data = load_json(QUESTIONS_FILE) or {"questions": []}
    questions = data.get("questions", [])
    if req.stream:
        filtered = [q for q in questions if (not q.get("streams") or req.stream in q.get("streams"))]
    else:
        filtered = questions[:]
    random.shuffle(filtered)
    selected = filtered[:5]
    client_questions = [
        {"id": q.get("id"), "question": q.get("question"), "choices": q.get("choices", []), "topic": q.get("topic_path")}
        for q in selected
    ]
    session_id = uuid.uuid4().hex
    sessions = load_json(SESSIONS_FILE) or {"sessions": {}}
    sessions.setdefault("sessions", {})[session_id] = {"question_ids": [q.get("id") for q in selected], "created_at": time.time()}
    save_json(SESSIONS_FILE, sessions)
    return {"session_id": session_id, "questions": client_questions}


@router.get("/streams")
async def get_streams():
    return {"streams": ["BUET", "Dhaka University Ka-Unit", "Medical Admission"]}


@router.post("/quiz/submit")
async def quiz_submit(req: QuizSubmitRequest):
    sessions = load_json(SESSIONS_FILE) or {"sessions": {}}
    sess = sessions.get("sessions", {}).get(req.session_id)
    if not sess:
        raise HTTPException(status_code=400, detail="Invalid or expired session_id")

    questions_data = load_json(QUESTIONS_FILE) or {"questions": []}
    qmap = {q.get("id"): q for q in questions_data.get("questions", [])}

    correct = 0
    total = 0
    topic_updates = {}
    breakdown = []

    for qid in sess.get("question_ids", []):
        q = qmap.get(qid)
        if not q:
            continue
        total += 1
        submitted = req.answers.get(qid)
        is_correct = submitted is not None and int(submitted) == int(q.get("answer_index"))
        if is_correct:
            correct += 1

        topic = q.get("topic_path") or "unknown"
        t = topic_updates.setdefault(topic, {"correct": 0, "total": 0})
        t["total"] += 1
        if is_correct:
            t["correct"] += 1

        breakdown.append({"id": qid, "correct": is_correct})

    percentage = 0 if total == 0 else round(100 * correct / total, 2)

    users = load_json(USERS_FILE) or {"users": {}}
    user_profile = users.get("users", {}).get(req.user_id, {"id": req.user_id, "moving_scores": [], "knowledge_graph": {}})
    user_profile.setdefault("moving_scores", []).append(percentage)
    user_profile["moving_scores"] = user_profile["moving_scores"][-MOVING_WINDOW:]

    for topic, vals in topic_updates.items():
        kg = user_profile.setdefault("knowledge_graph", {}).setdefault(topic, {"correct": 0, "total": 0})
        kg["correct"] += vals.get("correct", 0)
        kg["total"] += vals.get("total", 0)

    users.setdefault("users", {})[req.user_id] = user_profile
    save_json(USERS_FILE, users)

    moving_avg = sum(user_profile.get("moving_scores", [])) / max(1, len(user_profile.get("moving_scores", [])))

    prompt_constraints = []
    if moving_avg < 50:
        prompt_constraints.append("Simpler_Analogy_Bangla")

    weak_topics = []
    for topic, vals in user_profile.get("knowledge_graph", {}).items():
        total_t = vals.get("total", 0)
        if total_t > 0:
            score_t = 100 * vals.get("correct", 0) / total_t
            if score_t < 60:
                weak_topics.append({"topic": topic, "score": round(score_t, 2)})

    try:
        sessions.get("sessions", {}).pop(req.session_id, None)
        save_json(SESSIONS_FILE, sessions)
    except Exception:
        pass

    return {
        "score": correct,
        "percentage": percentage,
        "moving_average": round(moving_avg, 2),
        "prompt_constraints": prompt_constraints,
        "weak_topics": weak_topics,
        "breakdown": breakdown,
    }


@router.get("/chapters")
async def list_chapters():
    data = load_json(CHAPTERS_FILE) or {"chapters": []}
    return {"chapters": [{"id": c.get("id"), "title": c.get("title")} for c in data.get("chapters", [])]}


@router.get("/chapters/{chapter_id}/search")
async def chapter_search(chapter_id: str, q: str | None = None):
    chapter = CHAPTERS_CACHE.get(chapter_id)
    if not chapter:
        raise HTTPException(status_code=404, detail="Chapter not found")
    paras = chapter.get("paragraphs", [])
    if not q:
        return {"results": paras[:3]}
    if not SKLEARN_AVAILABLE:
        matches = [p for p in paras if q.lower() in p.lower()][:3]
        return {"results": matches}
    vec_paras = CHAPTER_VECTORIZERS.get(chapter_id)
    if not vec_paras:
        return {"results": paras[:3]}
    vec, paras_tfidf = vec_paras
    q_vec = vec.transform([q])
    sims = (paras_tfidf @ q_vec.T).toarray().ravel()
    idxs = list(np.argsort(-sims)[:3])
    results = [paras[i] for i in idxs if sims[i] > 0]
    return {"results": results}
