import os
from pathlib import Path
from dotenv import load_dotenv

try:
    from groq import Groq
except Exception:
    Groq = None

try:
    from google import genai
except Exception:
    genai = None

# Base (Teacher) directory
BASE_DIR = Path(__file__).resolve().parents[1]
load_dotenv(dotenv_path=BASE_DIR / ".env")

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

groq_client = Groq(api_key=GROQ_API_KEY) if (Groq is not None and GROQ_API_KEY) else None
gemini_client = genai.Client(api_key=GOOGLE_API_KEY) if (genai is not None and GOOGLE_API_KEY) else None

GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
TEXT_MODEL = os.getenv("ANALYSIS_MODEL", "openai/gpt-oss-120b")
NOTEBOOK_MODEL = os.getenv("NOTEBOOK_MODEL", "llama-3.3-70b-versatile")
LLM_MAX_TOKENS = int(os.getenv("TIGER_LLM_MAX_TOKENS", "1500"))

# Security settings for JWT tokens (used by OAuth2 password flow)
import secrets as _secrets
SECRET_KEY = os.getenv("SECRET_KEY", _secrets.token_urlsafe(32))
ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))
