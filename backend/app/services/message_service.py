from sqlalchemy import select
from sqlalchemy.orm import Session

from config import settings

from app.services.ai_service import AIService
from app.database.conversation_model import Conversation
from app.database.message_model import Message
from app.schemas.message_schema import MessageCreate
from app.services.memory_service import MemoryService


class MessageService:

    @staticmethod
    def get_user_conversation(
        db: Session,
        conversation_id: int,
        user_id: int
    ) -> Conversation | None:

        statement = select(Conversation).where(
            Conversation.id == conversation_id,
            Conversation.user_id == user_id
        )

        return db.scalar(statement)

    @staticmethod
    def create_chat_response(
        db: Session,
        conversation_id: int,
        user_id: int,
        message_data: MessageCreate
    ) -> list[Message] | None:

        conversation = MessageService.get_user_conversation(
            db=db,
            conversation_id=conversation_id,
            user_id=user_id
        )

        if conversation is None:
            return None

        cleaned_content = message_data.content.strip()

        if not cleaned_content:
            raise ValueError(
                "Message content cannot be empty."
            )

        user_message = Message(
            conversation_id=conversation_id,
            role="user",
            content=cleaned_content,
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
            .where(
                Message.conversation_id == conversation_id
            )
            .order_by(
                Message.created_at.asc(),
                Message.id.asc()
            )
        )

        conversation_history = list(
            db.scalars(history_statement).all()
        )

        ollama_messages = MemoryService.build_context(
            messages=conversation_history
        )

        ai_service = AIService()

        assistant_content = ai_service.generate_response(
        ollama_messages
        )

        assistant_message = Message(
            conversation_id=conversation_id,
            role="assistant",
            content=assistant_content,
             model_name=settings.OLLAMA_MODEL,
            confidence_score=None
        )

        db.add(assistant_message)

        try:
            db.commit()
            db.refresh(assistant_message)

        except Exception:
            db.rollback()
            raise

        return [
            user_message,
            assistant_message
        ]

    @staticmethod
    def get_conversation_messages(
        db: Session,
        conversation_id: int,
        user_id: int
    ) -> list[Message] | None:

        conversation = MessageService.get_user_conversation(
            db=db,
            conversation_id=conversation_id,
            user_id=user_id
        )

        if conversation is None:
            return None

        statement = (
            select(Message)
            .where(
                Message.conversation_id == conversation_id
            )
            .order_by(
                Message.created_at.asc(),
                Message.id.asc()
            )
        )

        return list(
            db.scalars(statement).all()
        )