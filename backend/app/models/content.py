from sqlalchemy import Boolean, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base
from app.models.mixins import IdMixin, OrderMixin


class Track(IdMixin, OrderMixin, Base):
    __tablename__ = "tracks"

    artist: Mapped[str] = mapped_column(String(255), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    duration: Mapped[str] = mapped_column(String(32), nullable=False)
    yandex_music_url: Mapped[str] = mapped_column(Text, nullable=False)
    audio_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    cover_url: Mapped[str | None] = mapped_column(Text, nullable=True)


class Review(IdMixin, OrderMixin, Base):
    __tablename__ = "reviews"

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(255), nullable=False)
    badge: Mapped[str | None] = mapped_column(String(255), nullable=True)
    avatar: Mapped[str] = mapped_column(Text, nullable=False)
    text: Mapped[str] = mapped_column(Text, nullable=False)


class Service(IdMixin, OrderMixin, Base):
    __tablename__ = "services"

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    icon: Mapped[str] = mapped_column(String(64), nullable=False)
    audience: Mapped[str] = mapped_column(String(32), nullable=False, index=True)  # "studio" | "business"


class PricingItem(IdMixin, OrderMixin, Base):
    __tablename__ = "pricing"

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    subtitle: Mapped[str] = mapped_column(String(255), nullable=False)
    price: Mapped[str] = mapped_column(String(64), nullable=False)
    unit: Mapped[str | None] = mapped_column(String(64), nullable=True)


class GalleryItem(IdMixin, OrderMixin, Base):
    __tablename__ = "gallery"

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    category: Mapped[str] = mapped_column(String(128), nullable=False)
    src: Mapped[str] = mapped_column(Text, nullable=False)
    alt: Mapped[str] = mapped_column(String(255), nullable=False)
    class_name: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    object_position: Mapped[str | None] = mapped_column(String(64), nullable=True)


class LabelArtist(IdMixin, OrderMixin, Base):
    __tablename__ = "label_artists"

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    image: Mapped[str] = mapped_column(Text, nullable=False)
    yandex_music_url: Mapped[str] = mapped_column(Text, nullable=False)


class ClientCase(IdMixin, OrderMixin, Base):
    __tablename__ = "clients"

    client: Mapped[str] = mapped_column(String(255), nullable=False)
    task: Mapped[str] = mapped_column(Text, nullable=False)
    image_src: Mapped[str | None] = mapped_column(Text, nullable=True)
    logo_only: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)


class Advantage(IdMixin, OrderMixin, Base):
    __tablename__ = "advantages"

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)


class TrackFeature(IdMixin, OrderMixin, Base):
    __tablename__ = "track_features"

    number: Mapped[str] = mapped_column(String(16), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)


class LabelRequirement(IdMixin, OrderMixin, Base):
    __tablename__ = "label_requirements"

    text: Mapped[str] = mapped_column(Text, nullable=False)


class Contacts(IdMixin, Base):
    __tablename__ = "contacts"

    id: Mapped[str] = mapped_column(String(64), primary_key=True, default="default")
    phone: Mapped[str] = mapped_column(String(64), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False)
    address: Mapped[str] = mapped_column(String(255), nullable=False)
    telegram_url: Mapped[str] = mapped_column(Text, nullable=False)
    whatsapp_url: Mapped[str] = mapped_column(Text, nullable=False)
    yandex_music_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    vk_url: Mapped[str | None] = mapped_column(Text, nullable=True)
