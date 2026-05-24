import os
import logging
from pathlib import Path
from datetime import datetime
from dotenv import load_dotenv

from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import String, Text, Integer, DateTime, ForeignKey
from typing import List, Dict, Optional

log = logging.getLogger(__name__)

# Load .env from project root
BASE_DIR = Path(__file__).resolve().parents[1]
load_dotenv(dotenv_path=BASE_DIR / ".env")

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+asyncpg://postgres:hriddo6547009@localhost:5431/teacher",
)

# Lazy/robust engine creation: prefer configured async driver, but fall back gracefully
engine = None
AsyncSessionLocal = None
try:
    # Attempt to create an async engine (will fail if driver like asyncpg is missing)
    from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker

    try:
        engine = create_async_engine(DATABASE_URL, echo=False)
        AsyncSessionLocal = async_sessionmaker(bind=engine, expire_on_commit=False, class_=AsyncSession)
    except ModuleNotFoundError as e:
        # Likely missing the database driver (asyncpg). Log and disable DB features.
        log.warning("Async DB driver missing: %s. Database features disabled.", e)
        engine = None
        AsyncSessionLocal = None
except Exception as e:
    log.warning("Failed to initialize async DB engine: %s", e)
    engine = None
    AsyncSessionLocal = None


async def get_db():
    # If DB isn't configured (missing asyncpg), yield None so handlers can
    # return a 503 or operate in degraded mode rather than crashing at import time.
    if AsyncSessionLocal is None:
        yield None
        return
    async with AsyncSessionLocal() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise
        else:
            # Only commit if no exception was raised by the endpoint
            try:
                await session.commit()
            except Exception as e:
                await session.rollback()
                # Log but don't re-raise so the endpoint response is still sent
                log.warning("DB commit error (rolling back): %s", e)


class Base(DeclarativeBase):
    pass


from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import String, Integer, DateTime
from datetime import datetime

class Base(DeclarativeBase):
    pass

class UserModel(Base):
    __tablename__ = "users"
    
    id: Mapped[str] = mapped_column(String(50), primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    
    # FIX: Add the missing column that asyncpg is trying to query
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=True) 
    
    grade: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class ChatMessageModel(Base):
    __tablename__ = "chat_messages"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[str] = mapped_column(String(50), ForeignKey("users.id", ondelete="CASCADE"))
    role: Mapped[str] = mapped_column(String(20))
    content: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
class StudentStateModel(Base):
    __tablename__ = "student_states"
    
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[str] = mapped_column(String(50), ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    weak_topics: Mapped[str] = mapped_column(Text, default="[]")          # JSON stringified list of topics
    captured_formulas: Mapped[str] = mapped_column(Text, default="[]")    # JSON stringified math expressions
    last_unresolved_query: Mapped[Optional[str]] = mapped_column(Text)     # Raw snippet of recent bottleneck

class NotebookModel(Base):
    __tablename__ = "notebooks"
    id: Mapped[str] = mapped_column(String(50), primary_key=True)
    user_id: Mapped[str] = mapped_column(String(50), ForeignKey("users.id", ondelete="CASCADE"))
    topic_name: Mapped[str] = mapped_column(String(255))
    notebook_content: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


async def create_tables():
    if engine is None:
        log.info("create_tables: Engine not configured, skipping table creation.")
        return
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
