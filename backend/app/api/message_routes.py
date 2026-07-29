from collections.abc import Generator

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from config import settings

from app.ai.ollama_service import OllamaService
from app.database.connection import get_db
from app.database.message_model import Message
from app.database.user_model import User
from app.schemas.message_schema import (
    MessageCreate,
    MessageResponse
)
from app.security.dependencies import get_current_user
from app.services.memory_service import MemoryService
from app.services.message_service import MessageService


router = APIRouter(
    prefix="/conversations/{conversation_id}/messages",
    tags=["Messages"]
)


@router.post(
    "",
    response_model=list[MessageResponse],
    status_code=status.HTTP_201_CREATED
)
def create_message(
    conversation_id: int,
    message_data: MessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    messages = MessageService.create_chat_response(
        db=db,
        conversation_id=conversation_id,
        user_id=current_user.id,
        message_data=message_data
    )

    if messages is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found."
        )

    return messages


@router.post(
    "/stream",
    response_class=StreamingResponse
)
def stream_message(
    conversation_id: int,
    message_data: MessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conversation = MessageService.get_user_conversation(
        db=db,
        conversation_id=conversation_id,
        user_id=current_user.id
    )

    if conversation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found."
        )

    user_message = Message(
        conversation_id=conversation_id,
        role="user",
        content=message_data.content.strip(),
        model_name=None,
        confidence_score=None
    )

    db.add(user_message)

    try:
        db.commit()
        db.refresh(user_message)

    except Exception:
        db.rollback()
        raise

    history_statement = (
        select(Message)
        .where(Message.conversation_id == conversation_id)
        .order_by(Message.created_at.asc())
    )

    conversation_history = list(
        db.scalars(history_statement).all()
    )

    ollama_messages = MemoryService.build_context(
    messages=conversation_history
)

    def generate_stream() -> Generator[str, None, None]:

        assistant_chunks: list[str] = []

        try:
            for chunk in OllamaService.stream_response(
                messages=ollama_messages
            ):
                assistant_chunks.append(chunk)
                yield chunk

            assistant_content = "".join(
                assistant_chunks
            ).strip()

            if assistant_content:
                assistant_message = Message(
                    conversation_id=conversation_id,
                    role="assistant",
                    content=assistant_content,
                    model_name=settings.OLLAMA_MODEL,
                    confidence_score=None
                )

                db.add(assistant_message)
                db.commit()

        except Exception as error:
            db.rollback()
            yield f"\n\nStreaming error: {str(error)}"

        finally:
            db.close()

    return StreamingResponse(
        generate_stream(),
        media_type="text/plain"
    )


@router.get(
    "",
    response_model=list[MessageResponse]
)
def get_messages(
    conversation_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    messages = MessageService.get_conversation_messages(
        db=db,
        conversation_id=conversation_id,
        user_id=current_user.id
    )

    if messages is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found."
        )

    return messages