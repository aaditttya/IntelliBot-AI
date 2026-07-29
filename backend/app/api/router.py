from fastapi import APIRouter

from app.api.auth import router as auth_router
from app.api.conversation_routes import router as conversation_router
from app.api.health import router as health_router
from app.api.message_routes import router as message_router
from app.api.rag_routes import router as rag_router


api_router = APIRouter()

api_router.include_router(health_router)
api_router.include_router(auth_router)
api_router.include_router(conversation_router)
api_router.include_router(message_router)
api_router.include_router(rag_router)