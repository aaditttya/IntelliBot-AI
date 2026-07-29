from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.user_model import User
from app.schemas.user_schema import UserCreate
from app.security.password import verify_password


class UserService:

    @staticmethod
    def get_user_by_email(
        db: Session,
        email: str
    ) -> User | None:

        statement = select(User).where(
            User.email == email.lower()
        )

        return db.scalar(statement)

    @staticmethod
    def authenticate_user(
        db: Session,
        email: str,
        password: str
    ) -> User | None:

        user = UserService.get_user_by_email(
            db=db,
            email=email
        )

        if user is None:
            return None

        password_is_correct = verify_password(
            plain_password=password,
            hashed_password=user.password_hash
        )

        if not password_is_correct:
            return None

        if not user.is_active:
            return None

        return user

    @staticmethod
    def create_user(
        db: Session,
        user_data: UserCreate,
        password_hash: str
    ) -> User:

        normalized_email = user_data.email.lower()

        existing_user = UserService.get_user_by_email(
            db=db,
            email=normalized_email
        )

        if existing_user is not None:
            raise ValueError(
                "A user with this email already exists."
            )

        user = User(
            name=user_data.name.strip(),
            email=normalized_email,
            password_hash=password_hash
        )

        db.add(user)

        try:
            db.commit()
            db.refresh(user)

        except Exception:
            db.rollback()
            raise

        return user