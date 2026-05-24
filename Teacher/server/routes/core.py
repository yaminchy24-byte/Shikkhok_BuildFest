import os
import io
import json
import uuid
import time
from datetime import datetime
from pathlib import Path
from typing import List, Optional

from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, EmailStr

from ..config import groq_client, gemini_client, TEXT_MODEL, GEMINI_MODEL
from ...TranscribedText import transcribe_image
from ...Audio2Text import transcribe_audio

# DB layer dependencies
from ..db import get_db, UserModel, ChatMessageModel, NotebookModel, StudentStateModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.dialects.postgresql import insert

router = APIRouter()

# --- Pydantic Request/Response Schemas ---

class AccountCreateRequest(BaseModel):
    user_id: str
    email: EmailStr
    grade: int = 1


class LoginRequest(BaseModel):
    user_id: str
    email: str


class AnalysisRequest(BaseModel):
    text: str
    user_id: Optional[str] = "guest"


class NotebookGenerateRequest(BaseModel):
    user_id: str
    student_grade: int
    topic_name: str


class TranslationRequest(BaseModel):
    text: str


# --- Audio & Vision Multimodal Cores ---

@router.post("/transcribe-audio")
async def handle_transcribe_audio(file: UploadFile = File(...)):
    if groq_client is None:
        raise HTTPException(status_code=500, detail="Groq client not configured")
    try:
        content = await file.read()
        transcription = transcribe_audio(content, client=groq_client, filename=file.filename)
        return {"text": transcription}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/ocr-image")
async def handle_ocr_image(file: UploadFile = File(...)):
    if gemini_client is None:
        raise HTTPException(status_code=500, detail="Gemini client not configured")
    try:
        content = await file.read()
        text = transcribe_image(content, client=gemini_client, model_id=GEMINI_MODEL)
        return {"text": text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# --- Core Chat Engine (With Real-Time Memory Telemetry Saving) ---

@router.post("/analyze-performance")
async def analyze_performance(request: AnalysisRequest, db: Optional[AsyncSession] = Depends(get_db)):
    """
    Handles regular chat box queries from the student UI.
    Maintains chat history memory and updates student states dynamically.
    """
    user_input = request.text.strip()
    if not user_input:
        raise HTTPException(status_code=400, detail="Input text cannot be empty.")
    if db is None:
        raise HTTPException(status_code=503, detail="Database session not initialized.")
    if groq_client is None:
        raise HTTPException(status_code=500, detail="Groq client not configured.")
        
    try:
        # 1. Pull last 6 context messages from PostgreSQL database to provide rolling chat memory
        history_result = await db.execute(
            select(ChatMessageModel)
            .where(ChatMessageModel.user_id == request.user_id)
            .order_by(ChatMessageModel.created_at.desc())
            .limit(6)
        )
        history_messages = history_result.scalars().all()[::-1] # Arrange chronologically

        # 2. Structural pedagogical persona configuration
        messages = [{
            "role": "system",
            "content": (
                "You are an encouraging, patient school teacher for Bangladeshi pupils in Grades 1-10. "
                "Answer all questions, homework validations, and inquiries concisely and natively in fluent Bengali. "
                "Use simple language, friendly educational analogies, and clean markdown line breaks."
            )
        }]
        
        for msg in history_messages:
            messages.append({"role": msg.role, "content": msg.content})

        messages.append({"role": "user", "content": user_input})

        # 3. High-Speed Low-Latency Cloud Inference
        response = groq_client.chat.completions.create(
            model=TEXT_MODEL, # Uses your fast llama-3.1-8b-instant setup
            messages=messages,
            temperature=0.3,
            max_tokens=800,
        )
        ai_response = response.choices[0].message.content.strip()

        # 4. Save conversations and capture light state telemetry if the user exists
        try:
            user_check = await db.execute(select(UserModel).where(UserModel.id == request.user_id))
            user_obj = user_check.scalar_one_or_none()
            
            if user_obj:
                # Save the chat turn messages
                user_msg = ChatMessageModel(user_id=request.user_id, role="user", content=user_input)
                ai_msg = ChatMessageModel(user_id=request.user_id, role="assistant", content=ai_response)
                db.add_all([user_msg, ai_msg])

                # Telemetry Mapping: Simple local classification keywords to flag weaknesses
                detected_topics = []
                lower_input = user_input.lower()
                if any(w in lower_input for w in ["ঠাকুর", "রবীন্দ্রনাথ", "কবিতা", "সাহিত্য", "নজরুল"]):
                    detected_topics.append("Bangla Literature")
                if any(w in lower_input for w in ["যোগ", "ভাগ", "গুন", "শতকরা", "গণিত", "বীজগণিত"]):
                    detected_topics.append("Mathematics")
                if any(w in lower_input for w in ["force", "বল", "গতি", "মেকানিকেস", "বিজ্ঞান"]):
                    detected_topics.append("Science")

                # State table transactional Upsert (Insert or Conflict-Update row state)
                state_stmt = insert(StudentStateModel).values(
                    user_id=request.user_id,
                    weak_topics=json.dumps(detected_topics),
                    captured_formulas=json.dumps([]),
                    last_unresolved_query=user_input[:200]
                )
                state_stmt = state_stmt.on_conflict_do_update(
                    index_elements=['user_id'],
                    set_={
                        "weak_topics": state_stmt.excluded.weak_topics,
                        "last_unresolved_query": state_stmt.excluded.last_unresolved_query
                    }
                )
                await db.execute(state_stmt)
                
                # Commit all actions cleanly to disk
                await db.commit()
                
        except Exception as db_err:
            print(f"Telemetry/Message write skipped or failed: {db_err}")
            if db is not None:
                await db.rollback()

        return {"analysis": ai_response}
    except Exception as e:
        print(f"Chat box error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# --- Feature Utilities ---

@router.post("/api/translate")
async def translate_english_to_bangla(request: TranslationRequest):
    """Translates English academic inputs to clean native Bangla instantly via Groq."""
    if groq_client is None:
        raise HTTPException(status_code=500, detail="Groq client not configured")
        
    text_to_translate = request.text.strip()
    if not text_to_translate:
        raise HTTPException(status_code=400, detail="Input text cannot be empty.")
        
    prompt = (
        f"Translate the following English text accurately and naturally into Bengali. "
        f"Maintain an educational, polite tone suitable for a school student. "
        f"Do not include any conversational introductions, meta-explanations, or extra notes. "
        f"Output ONLY the final translated Bengali text:\n\n"
        f"\"\"\"\n{text_to_translate}\n\"\"\""
    )
    
    try:
        response = groq_client.chat.completions.create(
            model=TEXT_MODEL,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.1,
        )
        return {"translated_text": response.choices[0].message.content.strip()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# --- Student Account Directory Subsystems ---

@router.post("/api/accounts/signup")
async def signup(request: AccountCreateRequest, db: Optional[AsyncSession] = Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured.")
    try:
        result = await db.execute(select(UserModel).where(UserModel.id == request.user_id))
        existing_user = result.scalar_one_or_none()
        if existing_user:
            existing_user.grade = request.grade
            existing_user.email = request.email
            await db.commit()
            return {"status": "success", "message": "User profile updated."}

        new_user = UserModel(id=request.user_id, email=request.email, grade=request.grade)
        db.add(new_user)
        await db.commit()
        return {"status": "success", "message": "Account initialized successfully."}
    except Exception as e:
        if db is not None: await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/api/accounts/login")
async def login(request: LoginRequest, db: Optional[AsyncSession] = Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured.")
    try:
        result = await db.execute(select(UserModel).where(UserModel.id == request.user_id))
        user = result.scalar_one_or_none()
        if user and user.email == request.email:
            return {"status": "success", "message": "Login successful", "user": {"id": user.id, "email": user.email, "grade": user.grade}}
        raise HTTPException(status_code=401, detail="Invalid credentials")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# --- Base UI Template Rendering Routes ---

@router.get("/create-account", response_class=HTMLResponse)
async def create_account_page():
    tpl_path = Path(__file__).resolve().parents[2] / "templates" / "create_account.html"
    if not tpl_path.exists():
        return HTMLResponse("<h1>Create account page not found</h1>", status_code=404)
    return HTMLResponse(tpl_path.read_text(encoding="utf-8"))


@router.get("/login", response_class=HTMLResponse)
async def login_page():
    tpl_path = Path(__file__).resolve().parents[2] / "templates" / "login.html"
    if not tpl_path.exists():
        return HTMLResponse("<h1>Login page not found</h1>", status_code=404)
    return HTMLResponse(tpl_path.read_text(encoding="utf-8"))


# --- Smart Notebook Engine (Stateful Summarization via Llama 3.3 70B) ---

@router.post("/api/notebook/generate")
async def generate_notebook(request: NotebookGenerateRequest, db: Optional[AsyncSession] = Depends(get_db)):
    """
    Summarizes conversational telemetry out of the student_states table
    to compile a comprehensive custom educational notebook using Llama 3.3 70B.
    """
    if groq_client is None:
        raise HTTPException(status_code=500, detail="Groq client not configured")
    if db is None:
        raise HTTPException(status_code=503, detail="Database session not active")
        
    notebook_id = f"nb_{uuid.uuid4().hex[:10]}"

    try:
        # 1. Fetch the concise state instead of heavy transcripts to maximize efficiency
        state_result = await db.execute(select(StudentStateModel).where(StudentStateModel.user_id == request.user_id))
        student_state = state_result.scalar_one_or_none()
        
        weaknesses = student_state.weak_topics if student_state else "[]"
        last_struggle = student_state.last_unresolved_query if student_state else f"wants to study {request.topic_name}"

        # 2. Build explicit curriculum compilation guidelines
        prompt = (
            f"You are an encouraging, expert textbook designer in Bangladesh.\n"
            f"Create a beautifully structured, personalized student study notebook in Bengali for a Grade {request.student_grade} student.\n"
            f"Core Topic Area: {request.topic_name}\n\n"
            f"Incorporate summary notes targeting these registered student metadata telemetry flags:\n"
            f"- Documented Weaknesses: {weaknesses}\n"
            f"- Recent Conceptual Bottleneck: '{last_struggle}'\n\n"
            f"Structure your entire output inside clean Markdown formatting containing clear targets, simple local analogies "
            f"(appropriate for a Grade {request.student_grade} child), LaTeX examples ($ or $$), and a brief review quiz hidden inside interactive HTML summaries (<details>).\n"
            f"Do not write conversational intro or outro lines. Start directly with the markdown content output."
        )

        # 3. Fire Flagship Llama 70B generation
        response = groq_client.chat.completions.create(
            model="llama-3.3-70b-versatile", 
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
            max_tokens=2500,
        )
        notebook_content = response.choices[0].message.content.strip()

        # 4. Save document structure safely to PostgreSQL
        db_notebook = NotebookModel(
            id=notebook_id,
            user_id=request.user_id,
            topic_name=request.topic_name,
            notebook_content=notebook_content,
        )
        db.add(db_notebook)
        await db.commit()

        return {"notebook_id": notebook_id, "notebook": notebook_content}
    except Exception as e:
        if db is not None: await db.rollback()
        print(f"Notebook generation failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/api/notebooks/{user_id}")
async def get_saved_notebooks(user_id: str, db: Optional[AsyncSession] = Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured.")
    try:
        result = await db.execute(select(NotebookModel).where(NotebookModel.user_id == user_id).order_by(NotebookModel.created_at.desc()))
        notebooks = result.scalars().all()
        return {
            "notebooks": [
                {
                    "id": nb.id, 
                    "topic_name": nb.topic_name, 
                    "notebook_content": nb.notebook_content,
                    "created_at": nb.created_at.isoformat()
                } for nb in notebooks
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))