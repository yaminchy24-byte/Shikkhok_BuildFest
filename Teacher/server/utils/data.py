import json
from pathlib import Path
from typing import Dict

# Optional TF-IDF
try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    SKLEARN_AVAILABLE = True
except Exception:
    TfidfVectorizer = None
    SKLEARN_AVAILABLE = False

# Base directory (Teacher folder)
BASE_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = BASE_DIR / "data"
QUESTIONS_FILE = DATA_DIR / "questions.json"
CHAPTERS_FILE = DATA_DIR / "chapters.json"
USERS_FILE = DATA_DIR / "users.json"
SESSIONS_FILE = DATA_DIR / "sessions.json"
MOVING_WINDOW = 5

CHAPTERS_CACHE: Dict[str, dict] = {}
CHAPTER_VECTORIZERS: Dict[str, object] = {}


def ensure_data_dir():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not QUESTIONS_FILE.exists():
        QUESTIONS_FILE.write_text(json.dumps({"questions": []}, indent=2))
    if not CHAPTERS_FILE.exists():
        CHAPTERS_FILE.write_text(json.dumps({"chapters": []}, indent=2))
    if not USERS_FILE.exists():
        USERS_FILE.write_text(json.dumps({"users": {}}, indent=2))
    if not SESSIONS_FILE.exists():
        SESSIONS_FILE.write_text(json.dumps({"sessions": {}}, indent=2))


def load_json(path: Path):
    try:
        return json.loads(path.read_text())
    except Exception:
        return None


def save_json(path: Path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False))


def load_chapters_and_build_vectorizers():
    global CHAPTERS_CACHE, CHAPTER_VECTORIZERS
    data = load_json(CHAPTERS_FILE) or {"chapters": []}
    CHAPTERS_CACHE = {c.get("id"): c for c in data.get("chapters", [])}
    if SKLEARN_AVAILABLE:
        for cid, c in CHAPTERS_CACHE.items():
            paras = c.get("paragraphs", [])
            if paras:
                vec = TfidfVectorizer().fit(paras)
                CHAPTER_VECTORIZERS[cid] = (vec, vec.transform(paras))


# Initialize on import
ensure_data_dir()
load_chapters_and_build_vectorizers()
