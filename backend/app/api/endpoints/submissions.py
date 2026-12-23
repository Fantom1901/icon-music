"""Роутеры четырёх ресурсов-заявок.

Доступ по контракту: ``POST`` открыт публично, ``GET``/``PATCH``/``DELETE``
требуют админ-сессию.
"""

from fastapi import APIRouter

from app.api.endpoints.factory import build_crud_router
from app.models import (
    Demo,
    DistributionSubmission,
    LabelApplication,
    Request,
)
from app.schemas import submissions as schemas

router = APIRouter()

router.include_router(
    build_crud_router(
        resource="demos",
        model=Demo,
        create_schema=schemas.DemoCreate,
        update_schema=schemas.DemoUpdate,
        read_schema=schemas.DemoRead,
        public_create=True,
    )
)

router.include_router(
    build_crud_router(
        resource="requests",
        model=Request,
        create_schema=schemas.RequestCreate,
        update_schema=schemas.RequestUpdate,
        read_schema=schemas.RequestRead,
        public_create=True,
    )
)

router.include_router(
    build_crud_router(
        resource="label-applications",
        model=LabelApplication,
        create_schema=schemas.LabelApplicationCreate,
        update_schema=schemas.LabelApplicationUpdate,
        read_schema=schemas.LabelApplicationRead,
        public_create=True,
    )
)

router.include_router(
    build_crud_router(
        resource="distribution-submissions",
        model=DistributionSubmission,
        create_schema=schemas.DistributionSubmissionCreate,
        update_schema=schemas.DistributionSubmissionUpdate,
        read_schema=schemas.DistributionSubmissionRead,
        public_create=True,
    )
)
