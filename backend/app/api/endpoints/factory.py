"""Фабрика CRUD-роутеров (Refine Simple REST) без дублирования кода.

Внимание: здесь намеренно нет ``from __future__ import annotations`` — схемы
передаются как замыкания и FastAPI должен получить реальные классы.
"""

from typing import Any

from fastapi import APIRouter, Depends, Request, Response, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, require_admin
from app.core.database import Base
from app.core.exceptions import NotFoundError
from app.repositories.base import BaseRepository, ListQuery
from app.services.telegram import notify_new_submission


def build_crud_router(
    *,
    resource: str,
    model: type[Base],
    create_schema: type[BaseModel],
    update_schema: type[BaseModel],
    read_schema: type[BaseModel],
    public_create: bool = False,
    public_read: bool = False,
) -> APIRouter:
    """Собирает router с list/get/create/patch/delete для одной модели.

    ``public_create`` — POST открыт без админ-сессии (заявки).
    ``public_read`` — GET открыт без админ-сессии (контент).
    """
    router = APIRouter(prefix=f"/{resource}", tags=[resource])

    read_dependencies = [] if public_read else [Depends(require_admin)]
    create_dependencies = [] if public_create else [Depends(require_admin)]
    admin_dependencies = [Depends(require_admin)]

    def repository(session: AsyncSession) -> BaseRepository[Any]:
        return BaseRepository(session, model)

    @router.get(
        "",
        response_model=list[read_schema],
        dependencies=read_dependencies,
    )
    async def list_items(
        request: Request,
        response: Response,
        session: AsyncSession = Depends(get_db),
    ) -> list[Any]:
        query = ListQuery.from_params(request.query_params)
        items, total = await repository(session).list(query)
        response.headers["X-Total-Count"] = str(total)
        return items

    @router.get(
        "/{item_id}",
        response_model=read_schema,
        dependencies=read_dependencies,
    )
    async def get_item(
        item_id: str,
        session: AsyncSession = Depends(get_db),
    ) -> Any:
        obj = await repository(session).get(item_id)
        if obj is None:
            raise NotFoundError(f"{resource} {item_id} not found")
        return obj

    @router.post(
        "",
        response_model=read_schema,
        status_code=status.HTTP_201_CREATED,
        dependencies=create_dependencies,
    )
    async def create_item(
        payload: create_schema,  # type: ignore[valid-type]
        session: AsyncSession = Depends(get_db),
    ) -> Any:
        data = payload.model_dump()
        obj = await repository(session).create(data)

        if public_create:
            await notify_new_submission(
                resource, payload.model_dump(by_alias=True, mode="json")
            )

        return obj

    @router.patch(
        "/{item_id}",
        response_model=read_schema,
        dependencies=admin_dependencies,
    )
    async def update_item(
        item_id: str,
        payload: update_schema,  # type: ignore[valid-type]
        session: AsyncSession = Depends(get_db),
    ) -> Any:
        repo = repository(session)
        obj = await repo.get(item_id)
        if obj is None:
            raise NotFoundError(f"{resource} {item_id} not found")
        return await repo.update(obj, payload.model_dump(exclude_unset=True))

    @router.delete(
        "/{item_id}",
        dependencies=admin_dependencies,
    )
    async def delete_item(
        item_id: str,
        session: AsyncSession = Depends(get_db),
    ) -> dict[str, str]:
        repo = repository(session)
        obj = await repo.get(item_id)
        if obj is None:
            raise NotFoundError(f"{resource} {item_id} not found")
        await repo.delete(obj)
        return {"id": item_id}

    return router
