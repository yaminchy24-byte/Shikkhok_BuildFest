import os
from pathlib import Path
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

# Import routers
from .server.routes.admission import router as admission_router
from .server.routes.core import router as core_router
from .server.routes.notebook import router as notebook_router

# Ensure DB tables exist on startup
try:
    from .server.db import create_tables
except Exception:
    create_tables = None

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(title="Shikhkhok Assistant AI - Modular")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Templates and static
templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))
app.mount("/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")

# Include routers
app.include_router(core_router)
app.include_router(admission_router)
app.include_router(notebook_router)


@app.on_event("startup")
async def _create_tables_on_startup():
    if create_tables is not None:
        try:
            await create_tables()
        except Exception:
            # don't block startup if DB is not configured; errors will surface on DB endpoints
            pass


@app.get("/", response_class=HTMLResponse)
async def root(request: Request):
    # Serve the static HTML template file directly to avoid Jinja2 loader
    # resolution problems in development/reload environments.
    tpl_path = BASE_DIR / "templates" / "index.html"
    # Fallback to absolute path in case the resolved BASE_DIR differs
    # under the development reloader environment.
    if not tpl_path.exists():
        tpl_path = Path("/Users/zawadishmam/Developer/Hackathon/Teacher/templates/index.html")
    try:
        with open(tpl_path, "r", encoding="utf-8") as fh:
            content = fh.read()
        return HTMLResponse(content)
    except FileNotFoundError:
        return HTMLResponse("<h1>Template not found</h1>", status_code=500)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=int(os.getenv("PORT", "8000")), reload=True)