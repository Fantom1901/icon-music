"""Общие зависимости API."""

from app.core.database import get_db
from app.core.security import require_admin

__all__ = ["get_db", "require_admin"]
