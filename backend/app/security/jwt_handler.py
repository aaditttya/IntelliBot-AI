from datetime import datetime, timedelta, timezone
from typing import Any

from jose import JWTError, jwt

from config import settings


def create_access_token(
    subject: str,
    expires_minutes: int | None = None
) -> str:

    expire_minutes = (
        expires_minutes
        if expires_minutes is not None
        else settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )

    expire_time = (
        datetime.now(timezone.utc)
        + timedelta(minutes=expire_minutes)
    )

    payload: dict[str, Any] = {
        "sub": subject,
        "exp": expire_time
    }

    return jwt.encode(
        payload,
        settings.JWT_SECRET_KEY,
        algorithm=settings.JWT_ALGORITHM
    )


def decode_access_token(
    token: str
) -> dict[str, Any]:

    try:
        return jwt.decode(
            token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.JWT_ALGORITHM]
        )

    except JWTError as error:
        raise ValueError(
            "Invalid or expired access token."
        ) from error