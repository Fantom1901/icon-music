"""Универсальный async-репозиторий с поддержкой Refine-запросов."""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any, Generic, TypeVar

from sqlalchemy import DateTime, String, Text, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import Base

ModelT = TypeVar("ModelT", bound=Base)

RESERVED_PARAMS = {"_start", "_end", "_sort", "_order", "q"}
RANGE_SUFFIXES = {"_gte": "gte", "_lte": "lte"}
DEFAULT_PAGE_SIZE = 25


@dataclass
class QueryFilter:
    field: str
    op: str  # "eq" | "gte" | "lte"
    values: list[str]


@dataclass
class ListQuery:
    """Разобранные query-параметры списка (Refine Simple REST)."""

    start: int = 0
    end: int | None = None
    sort: str | None = None
    order: str = "asc"
    q: str | None = None
    filters: list[QueryFilter] = field(default_factory=list)

    @classmethod
    def from_params(cls, params: Any) -> "ListQuery":
        equality: dict[str, list[str]] = {}
        ranges: list[QueryFilter] = []

        for key, value in params.multi_items():
            if key in RESERVED_PARAMS:
                continue

            op = next(
                (op for suffix, op in RANGE_SUFFIXES.items() if key.endswith(suffix)),
                None,
            )
            if op is not None:
                field_name = key[: -len(op) - 1]
                ranges.append(QueryFilter(field=field_name, op=op, values=[value]))
            else:
                equality.setdefault(key, []).append(value)

        filters = [
            QueryFilter(field=name, op="eq", values=values)
            for name, values in equality.items()
        ]
        filters.extend(ranges)

        raw_start = params.get("_start")
        raw_end = params.get("_end")

        return cls(
            start=int(raw_start) if raw_start is not None else 0,
            end=int(raw_end) if raw_end is not None else None,
            sort=params.get("_sort"),
            order="desc" if params.get("_order") == "desc" else "asc",
            q=params.get("q"),
            filters=filters,
        )


def to_snake(name: str) -> str:
    """``submittedAt`` -> ``submitted_at`` (Refine присылает camelCase)."""
    return re.sub(r"(?<!^)(?=[A-Z])", "_", name).lower()


def _coerce(column: Any, value: str) -> Any:
    if isinstance(column.type, DateTime):
        try:
            return datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return value
    return value


class BaseRepository(Generic[ModelT]):
    """CRUD для произвольной ORM-модели."""

    model: type[ModelT]

    def __init__(self, session: AsyncSession, model: type[ModelT]) -> None:
        self.session = session
        self.model = model

    # -- query building ---------------------------------------------------

    def _conditions(self, query: ListQuery) -> list[Any]:
        conditions: list[Any] = []

        for item in query.filters:
            column = getattr(self.model, to_snake(item.field), None)
            if column is None:
                continue

            if item.op == "eq":
                if len(item.values) == 1:
                    conditions.append(column == _coerce(column, item.values[0]))
                else:
                    conditions.append(
                        column.in_([_coerce(column, value) for value in item.values])
                    )
            elif item.op == "gte":
                conditions.append(column >= _coerce(column, item.values[0]))
            elif item.op == "lte":
                conditions.append(column <= _coerce(column, item.values[0]))

        if query.q:
            pattern = f"%{query.q}%"
            text_columns = [
                column
                for column in self.model.__table__.columns
                if isinstance(column.type, (String, Text))
            ]
            if text_columns:
                conditions.append(
                    or_(*[column.ilike(pattern) for column in text_columns])
                )

        return conditions

    # -- CRUD -------------------------------------------------------------

    async def list(self, query: ListQuery) -> tuple[list[ModelT], int]:
        conditions = self._conditions(query)

        stmt = select(self.model)
        count_stmt = select(func.count()).select_from(self.model)
        if conditions:
            stmt = stmt.where(*conditions)
            count_stmt = count_stmt.where(*conditions)

        sort_field = to_snake(query.sort) if query.sort else None
        if sort_field and hasattr(self.model, sort_field):
            column = getattr(self.model, sort_field)
            stmt = stmt.order_by(column.desc() if query.order == "desc" else column.asc())

        if query.end is not None:
            limit = max(query.end - query.start, 0)
            stmt = stmt.offset(max(query.start, 0)).limit(limit)
        elif query.start:
            stmt = stmt.offset(query.start)

        total = (await self.session.execute(count_stmt)).scalar_one()
        items = list((await self.session.execute(stmt)).scalars().all())
        return items, int(total)

    async def get(self, item_id: str) -> ModelT | None:
        return await self.session.get(self.model, item_id)

    async def create(self, data: dict[str, Any]) -> ModelT:
        payload = {
            key: value
            for key, value in data.items()
            if not (key == "id" and value is None)
        }
        obj = self.model(**payload)
        self.session.add(obj)
        await self.session.commit()
        await self.session.refresh(obj)
        return obj

    async def update(self, obj: ModelT, data: dict[str, Any]) -> ModelT:
        for key, value in data.items():
            setattr(obj, key, value)
        await self.session.commit()
        await self.session.refresh(obj)
        return obj

    async def delete(self, obj: ModelT) -> None:
        await self.session.delete(obj)
        await self.session.commit()
