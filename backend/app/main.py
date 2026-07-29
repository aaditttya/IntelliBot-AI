from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.database.connection import create_database_tables
from config import settings


app = FastAPI(
    title=settings.APP_NAME,
    description=(
        "Context-Aware AI Assistant with "
        "LLM, RAG, Memory and Analytics"
    ),
    version=settings.APP_VERSION,
    debug=settings.DEBUG,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    api_router,
    prefix="/api",
)


@app.on_event("startup")
def startup_event():
    create_database_tables()


@app.get("/", tags=["Root"])
def home():
    return {
        "status": "success",
        "application": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "message": (
            "IntelliBot AI backend is running successfully"
        ),
    }