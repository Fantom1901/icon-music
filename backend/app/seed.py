"""Идемпотентный перенос начальных данных из ``src/server/mock-db.ts``.

Запуск: ``python -m app.seed``.

Скрипт создаёт записи только если их ещё нет (по ``id``), поэтому повторный
запуск не дублирует данные.
"""

import asyncio
from datetime import datetime
from typing import Any

from app.core.database import Base, async_session_factory
from app.models import (
    Demo,
    DistributionSubmission,
    GalleryItem,
    LabelApplication,
    PricingItem,
    Request,
    Review,
    Service,
    Track,
)


def _dt(value: str) -> datetime:
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


DEMOS: list[dict[str, Any]] = [
    {
        "id": "demo-001",
        "name": "Пример артиста",
        "phone": "+7 (900) 000-00-01",
        "status": "new",
        "submitted_at": _dt("2026-11-02T10:00:00Z"),
        "demos": [{"name": "demo-track.mp3", "url": "/uploads/demo-track.mp3"}],
    },
]

REQUESTS: list[dict[str, Any]] = [
    {
        "id": "request-001",
        "name": "Пример обращения",
        "phone": "",
        "email": "hello@example.com",
        "message": "Демонстрационное сообщение из формы в футере.",
        "status": "new",
        "submitted_at": _dt("2026-11-02T10:00:00Z"),
    },
]

LABEL_APPLICATIONS: list[dict[str, Any]] = [
    {
        "id": "label-001",
        "artist_name": "Пример артиста / проекта",
        "location": "Владивосток",
        "phone": "+7 (900) 000-00-03",
        "email": "artist@example.com",
        "about": "Демонстрационный рассказ об артисте и его проекте.",
        "past_projects": "Описание предыдущих проектов и опыта работы.",
        "streaming_links": ["https://example.com/artist"],
        "release_achievements": "Пример достижений релизов.",
        "release_schedule": "Январь — сингл «Название»\nМарт — EP «Название»",
        "planned_music": "Описание музыки, которую планирует выпускать артист.",
        "collaboration": "Ожидания от сотрудничества с лейблом.",
        "social_links": ["https://example.com/social"],
        "promo_visuals": [
            {"name": "promo-visual.jpg", "url": "/uploads/promo-visual.jpg"}
        ],
        "demos": [{"name": "label-demo.mp3", "url": "/uploads/label-demo.mp3"}],
        "status": "new",
        "submitted_at": _dt("2026-11-02T10:00:00Z"),
    },
]

DISTRIBUTION_SUBMISSIONS: list[dict[str, Any]] = [
    {
        "id": "release-001",
        "type": "release",
        "status": "new",
        "submitted_at": _dt("2026-11-02T10:00:00Z"),
        "release": {
            "email": "artist@example.com",
            "phone": "+7 (900) 000-00-00",
            "artistName": "Yasan",
            "releaseTitle": "Плен",
            "genre": "Рэп",
            "version": "Original",
            "distributionType": "Базовая",
            "releaseType": "Single",
            "tracks": ["Плен"],
            "trackUrl": "https://example.com/track",
            "releaseDate": "2026-12-01",
            "musicAuthor": "Yasan",
            "lyricsAuthor": "Yasan",
            "hasExplicitLyrics": False,
            "coverFile": {"name": "cover.jpg", "url": "/uploads/cover.jpg"},
            "docFile": {"name": "release.pdf", "url": "/uploads/release.pdf"},
        },
    },
]

TRACKS: list[dict[str, Any]] = [
    {
        "id": "kasper-nevynosimo",
        "artist": "Kasper",
        "title": "Невыносимо",
        "duration": "2:48",
        "yandex_music_url": "https://music.yandex.ru/track/128186361",
        "order": 1,
    },
    {
        "id": "yasan-plen",
        "artist": "Yasan",
        "title": "Плен",
        "duration": "2:34",
        "yandex_music_url": "https://music.yandex.ru/track/110030127",
        "order": 2,
    },
]

REVIEWS: list[dict[str, Any]] = [
    {
        "id": "hollyflame",
        "name": "HOLLYFLAME",
        "role": "Музыкальный артист",
        "badge": "2 млн прослушиваний в месяц на Яндекс Музыке",
        "avatar": "/images/reviews/hollyflame.jpeg",
        "text": "Спасибо за тёплый приём и помощь с записью!",
        "order": 1,
    },
    {
        "id": "kolya-marina",
        "name": "Коля «Женат на Марине»",
        "role": "Инфлюенсер, автор контента",
        "badge": "2 млн подписчиков",
        "avatar": "/images/reviews/zhena-na-marine.jpeg",
        "text": "Работать комфортно, атмосфера топ.",
        "order": 2,
    },
]

SERVICES: list[dict[str, Any]] = [
    {
        "id": "01",
        "title": "Запись вокала и инструментов",
        "description": "Запись вокала, живых инструментов, подкастов.",
        "icon": "Mic",
        "audience": "studio",
        "order": 1,
    },
    {
        "id": "b01",
        "title": "Озвучка роликов и автоответчиков",
        "description": "Озвучка рекламы профессиональным дикторским голосом.",
        "icon": "Mic",
        "audience": "business",
        "order": 1,
    },
]

PRICING: list[dict[str, Any]] = [
    {
        "id": "p1",
        "title": "Запись вокала и инструментов",
        "subtitle": "Аренда тон-зала с профессиональным звукоинженером",
        "price": "1 500 ₽",
        "unit": "/ час",
        "order": 1,
    },
    {
        "id": "p2",
        "title": "Аранжировка / Бит на заказ",
        "subtitle": "Эксклюзивный продакшн с передачей полных авторских прав",
        "price": "от 8 000 ₽",
        "order": 2,
    },
]

GALLERY: list[dict[str, Any]] = [
    {
        "id": "control-room",
        "title": "Главная аппаратная",
        "category": "Control Room A",
        "src": "/images/gallery/studia-zvukozapisi-vladivostok-apparatnaya-icon-music.jpg",
        "alt": "Главная аппаратная студии ICON MUSIC",
        "class_name": "lg:col-span-7",
        "order": 1,
    },
    {
        "id": "vocal-booth",
        "title": "Вокальная комната",
        "category": "Acoustic Booth",
        "src": "/images/gallery/vokalnaya-komnata-ton-zal-vladivostok-icon-music.jpg",
        "alt": "Акустическая вокальная кабина ICON MUSIC",
        "class_name": "lg:col-span-5",
        "order": 2,
    },
]

SEED_PLAN: list[tuple[type[Base], list[dict[str, Any]]]] = [
    (Demo, DEMOS),
    (Request, REQUESTS),
    (LabelApplication, LABEL_APPLICATIONS),
    (DistributionSubmission, DISTRIBUTION_SUBMISSIONS),
    (Track, TRACKS),
    (Review, REVIEWS),
    (Service, SERVICES),
    (PricingItem, PRICING),
    (GalleryItem, GALLERY),
]


async def seed() -> None:
    created = 0
    skipped = 0

    async with async_session_factory() as session:
        for model, rows in SEED_PLAN:
            for row in rows:
                exists = await session.get(model, row["id"])
                if exists is not None:
                    skipped += 1
                    continue
                session.add(model(**row))
                created += 1
        await session.commit()

    print(f"Seed завершён: создано {created}, пропущено (уже есть) {skipped}.")


if __name__ == "__main__":
    asyncio.run(seed())
