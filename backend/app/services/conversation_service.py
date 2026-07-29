from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.conversation_model import Conversation
from app.schemas.conversation_schema import (
    ConversationCreate,
    ConversationUpdate
)


class ConversationService:

    @staticmethod
    def create_conversation(
        db: Session,
        user_id: int,
        conversation_data: ConversationCreate
    ) -> Conversation:

        conversation = Conversation(
            title=conversation_data.title.strip(),
            user_id=user_id
        )

        db.add(conversation)

        try:
            db.commit()
            db.refresh(conversation)

        except Exception:
            db.rollback()
            raise

        return conversation

    @staticmethod
    def get_user_conversations(
        db: Session,
        user_id: int
    ) -> list[Conversation]:

        statement = (
            select(Conversation)
            .where(Conversation.user_id == user_id)
            .order_by(Conversation.updated_at.desc())
        )

        return list(
            db.scalars(statement).all()
        )

    @staticmethod
    def get_conversation_by_id(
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
    def delete_conversation(
        db: Session,
        conversation_id: int,
        user_id: int
    ) -> bool:

        conversation = (
            ConversationService.get_conversation_by_id(
                db=db,
                conversation_id=conversation_id,
                user_id=user_id
            )
        )

        if conversation is None:
            return False

        db.delete(conversation)

        try:
            db.commit()

        except Exception:
            db.rollback()
            raise

        return True

    @staticmethod
    def update_conversation(
        db: Session,
        conversation_id: int,
        user_id: int,
        conversation_data: ConversationUpdate
    ) -> Conversation | None:

        conversation = (
            ConversationService.get_conversation_by_id(
                db=db,
                conversation_id=conversation_id,
                user_id=user_id
            )
        )

        if conversation is None:
            return None

        conversation.title = conversation_data.title.strip()

        try:
            db.commit()
            db.refresh(conversation)

        except Exception:
            db.rollback()
            raise

        return conversation