from datetime import datetime, timezone
from uuid import uuid4
from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column


def generate_id() -> str:
    return uuid4().hex[:12]


class IdMixin:
    id: Mapped[str] = mapped_column(String(64), primary_key=True, default=generate_id)


class OrderMixin:
    order: Mapped[int] = mapped_column(Integer, default=0, nullable=False, index=True)


class SubmissionMixin(IdMixin):
    status: Mapped[str] = mapped_column(String(32), default="new", nullable=False, index=True)
    submitted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
        index=True,
    )
    admin_note: Mapped[str | None] = mapped_column(Text, nullable=True)
