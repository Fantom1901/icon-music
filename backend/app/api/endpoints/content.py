"""Роутеры пяти контентных ресурсов (CMS).

Доступ по контракту: ``GET`` открыт публично, ``POST``/``PATCH``/``DELETE``
требуют админ-сессию.
"""

from fastapi import APIRouter

from app.api.endpoints.factory import build_crud_router
from app.models import GalleryItem, PricingItem, Review, Service, Track
from app.schemas import content as schemas

router = APIRouter()

router.include_router(
    build_crud_router(
        resource="tracks",
        model=Track,
        create_schema=schemas.TrackCreate,
        update_schema=schemas.TrackUpdate,
        read_schema=schemas.TrackRead,
        public_read=True,
    )
)

router.include_router(
    build_crud_router(
        resource="reviews",
        model=Review,
        create_schema=schemas.ReviewCreate,
        update_schema=schemas.ReviewUpdate,
        read_schema=schemas.ReviewRead,
        public_read=True,
    )
)

router.include_router(
    build_crud_router(
        resource="services",
        model=Service,
        create_schema=schemas.ServiceCreate,
        update_schema=schemas.ServiceUpdate,
        read_schema=schemas.ServiceRead,
        public_read=True,
    )
)

router.include_router(
    build_crud_router(
        resource="pricing",
        model=PricingItem,
        create_schema=schemas.PricingCreate,
        update_schema=schemas.PricingUpdate,
        read_schema=schemas.PricingRead,
        public_read=True,
    )
)

router.include_router(
    build_crud_router(
        resource="gallery",
        model=GalleryItem,
        create_schema=schemas.GalleryCreate,
        update_schema=schemas.GalleryUpdate,
        read_schema=schemas.GalleryRead,
        public_read=True,
    )
)
