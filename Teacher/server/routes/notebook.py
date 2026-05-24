from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import time
from ..config import groq_client, NOTEBOOK_MODEL

router = APIRouter(prefix="/api/notebook")


class NotebookGenerateRequest(BaseModel):
    user_id: str
    student_grade: int
    topic_name: str


@router.post("/generate")
async def generate_notebook(request: NotebookGenerateRequest):
    if groq_client is None:
        raise HTTPException(status_code=500, detail="Groq client not configured")

    # Build adaptive, NCTB-aligned pedagogical prompt
    prompt = (
        f"You are a master NCTB (National Curriculum and Textbook Board) curriculum designer in Bangladesh. "
        f"Your task is to create a comprehensive, engaging study notebook for a Grade {request.student_grade} student "
        f"on the topic: '{request.topic_name}'.\n\n"
        "The notebook MUST be in clear, student-friendly Bengali and follow this structure:\n"
        "1. **শিরোনাম (Title)**: A catchy and clear title.\n"
        "2. **মূল ধারণা (Core Concept)**: Explain the concept using a real-world Bangladeshi analogy (e.g., local markets, nature, or festivals).\n"
        "3. **গুরুত্বপূর্ণ পয়েন্ট (Key Points)**: Use bullet points for easy reading.\n"
        "4. **উদাহরন (Example)**: Provide 1-2 solved examples with step-by-step explanations.\n"
        "5. **নিজে করো (Practice Questions)**: 2 challenging but fair practice questions.\n"
        "6. **শিক্ষকের টিপস (Teacher's Tip)**: A small encouragement or mnemonic to remember the concept.\n\n"
        "Format using clean Markdown with bold headings and LaTeX ($) for any math/science symbols."
    )

    try:
        response = groq_client.chat.completions.create(
            model=NOTEBOOK_MODEL,
            messages=[
                {"role": "system", "content": "You are a helpful and expert educational assistant specialized in the Bangladeshi NCTB curriculum."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.4,
            max_tokens=2500,
        )
        return {"notebook": response.choices[0].message.content.strip()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
