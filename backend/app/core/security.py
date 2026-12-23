"""Проверка cookie админ-сессии и зависимость ``require_admin``.

Токен сессии — SHA-256 от ``f"{SESSION_SALT}:{admin_password.strip()}"``.
Сравнение выполняется в постоянном времени через ``hmac.compare_digest``.
"""

import hashlib
import hmac

from fastapi import Request

from app.core.config import settings
from app.core.exceptions import UnauthorizedError

SESSION_SALT = "icon-music-admin-session"
ADMIN_SESSION_COOKIE = "admin_session"


def create_admin_session_token(password: str | None = None) -> str:
    """Возвращает hex-дайджест ожидаемого значения cookie."""
    value = settings.admin_password if password is None else password
    raw = f"{SESSION_SALT}:{value.strip()}"
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def is_valid_admin_session(token: str | None) -> bool:
    """Проверяет токен cookie в постоянном времени."""
    if not token:
        return False
    return hmac.compare_digest(token, create_admin_session_token())


def get_session_token(request: Request) -> str | None:
    return request.cookies.get(ADMIN_SESSION_COOKIE)


def require_admin(request: Request) -> None:
    """FastAPI-зависимость: пропускает только валидную админ-сессию."""
    if not is_valid_admin_session(get_session_token(request)):
        raise UnauthorizedError()
