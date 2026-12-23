"""Схемы пяти контентных ресурсов (CMS)."""

from typing import Literal

from app.schemas.common import CamelModel


# --- tracks --------------------------------------------------------------


class TrackCreate(CamelModel):
    id: str | None = None
    artist: str
    title: str
    duration: str
    yandex_music_url: str
    audio_url: str | None = None
    cover_url: str | None = None
    order: int = 0


class TrackUpdate(CamelModel):
    artist: str | None = None
    title: str | None = None
    duration: str | None = None
    yandex_music_url: str | None = None
    audio_url: str | None = None
    cover_url: str | None = None
    order: int | None = None


class TrackRead(CamelModel):
    id: str
    artist: str
    title: str
    duration: str
    yandex_music_url: str
    audio_url: str | None = None
    cover_url: str | None = None
    order: int = 0


# --- reviews -------------------------------------------------------------


class ReviewCreate(CamelModel):
    id: str | None = None
    name: str
    role: str
    badge: str | None = None
    avatar: str
    text: str
    order: int = 0


class ReviewUpdate(CamelModel):
    name: str | None = None
    role: str | None = None
    badge: str | None = None
    avatar: str | None = None
    text: str | None = None
    order: int | None = None


class ReviewRead(CamelModel):
    id: str
    name: str
    role: str
    badge: str | None = None
    avatar: str
    text: str
    order: int = 0


# --- services ------------------------------------------------------------


class ServiceCreate(CamelModel):
    id: str | None = None
    title: str
    description: str
    icon: str
    audience: Literal["studio", "business"]
    order: int = 0


class ServiceUpdate(CamelModel):
    title: str | None = None
    description: str | None = None
    icon: str | None = None
    audience: Literal["studio", "business"] | None = None
    order: int | None = None


class ServiceRead(CamelModel):
    id: str
    title: str
    description: str
    icon: str
    audience: Literal["studio", "business"]
    order: int = 0


# --- pricing -------------------------------------------------------------


class PricingCreate(CamelModel):
    id: str | None = None
    title: str
    subtitle: str
    price: str
    unit: str | None = None
    order: int = 0


class PricingUpdate(CamelModel):
    title: str | None = None
    subtitle: str | None = None
    price: str | None = None
    unit: str | None = None
    order: int | None = None


class PricingRead(CamelModel):
    id: str
    title: str
    subtitle: str
    price: str
    unit: str | None = None
    order: int = 0


# --- gallery -------------------------------------------------------------


class GalleryCreate(CamelModel):
    id: str | None = None
    title: str
    category: str
    src: str
    alt: str
    class_name: str = ""
    object_position: str | None = None
    order: int = 0


class GalleryUpdate(CamelModel):
    title: str | None = None
    category: str | None = None
    src: str | None = None
    alt: str | None = None
    class_name: str | None = None
    object_position: str | None = None
    order: int | None = None


class GalleryRead(CamelModel):
    id: str
    title: str
    category: str
    src: str
    alt: str
    class_name: str = ""
    object_position: str | None = None
    order: int = 0
