from typing import Any
from sqlalchemy import String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base
from app.models.mixins import SubmissionMixin


class Demo(SubmissionMixin, Base):
    __tablename__ = "demos"

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(64), nullable=False)
    demos: Mapped[list[dict[str, Any]]] = mapped_column(JSONB, default=list, nullable=False)


class Request(SubmissionMixin, Base):
    __tablename__ = "requests"

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(64), default="", nullable=False)
    email: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)


class LabelApplication(SubmissionMixin, Base):
    __tablename__ = "label_applications"

    artist_name: Mapped[str] = mapped_column(String(255), nullable=False)
    location: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(64), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False)
    about: Mapped[str] = mapped_column(Text, nullable=False)
    past_projects: Mapped[str] = mapped_column(Text, nullable=False)
    streaming_links: Mapped[list[str]] = mapped_column(JSONB, default=list, nullable=False)
    release_achievements: Mapped[str] = mapped_column(Text, nullable=False)
    release_schedule: Mapped[str] = mapped_column(Text, nullable=False)
    planned_music: Mapped[str] = mapped_column(Text, nullable=False)
    collaboration: Mapped[str] = mapped_column(Text, nullable=False)
    social_links: Mapped[list[str]] = mapped_column(JSONB, default=list, nullable=False)
    promo_visuals: Mapped[list[dict[str, Any]]] = mapped_column(JSONB, default=list, nullable=False)
    demos: Mapped[list[dict[str, Any]]] = mapped_column(JSONB, default=list, nullable=False)


class DistributionSubmission(SubmissionMixin, Base):
    __tablename__ = "distribution_submissions"

    type: Mapped[str] = mapped_column(String(32), nullable=False, index=True)  # "release" | "pitching"
    release: Mapped[dict[str, Any] | None] = mapped_column(JSONB, nullable=True)
    pitching: Mapped[dict[str, Any] | None] = mapped_column(JSONB, nullable=True)
