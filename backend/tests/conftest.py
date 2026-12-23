"""Общие фикстуры интеграционных тестов API.

Тесты ходят в приложение через ``httpx.ASGITransport`` (без реального
сетевого сервера) и используют PostgreSQL из ``DATABASE_URL`` — ту же базу,
куда CI накатывает миграции ``alembic upgrade head``.

После каждого теста все таблицы моделей очищаются (``TRUNCATE ... CASCADE``),
поэтому тесты изолированы и не зависят от порядка запуска.
"""

from collections.abc import AsyncGenerator

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.pool import NullPool

from app.core.config import settings
from app.core.database import Base, get_db
from app.core.security import ADMIN_SESSION_COOKIE, create_admin_session_token
from app.main import app

# NullPool: каждое соединение закрывается сразу после использования, поэтому
# пул не переживает закрытие event loop между тестами (pytest-asyncio, function scope).
engine = create_async_engine(settings.database_url, poolclass=NullPool)
session_factory = async_sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)


async def _override_get_db() -> AsyncGenerator[AsyncSession, None]:
    """Подменяет сессию приложения сессией тестового движка."""
    async with session_factory() as session:
        yield session


app.dependency_overrides[get_db] = _override_get_db


@pytest.fixture(autouse=True)
async def clean_tables() -> AsyncGenerator[None, None]:
    """Очищает таблицы после каждого теста, чтобы не копить данные."""
    yield
    tables = ", ".join(f'"{table.name}"' for table in Base.metadata.sorted_tables)
    async with engine.begin() as connection:
        await connection.execute(text(f"TRUNCATE {tables} RESTART IDENTITY CASCADE"))


def _new_client() -> AsyncClient:
    return AsyncClient(transport=ASGITransport(app=app), base_url="http://testserver")


@pytest.fixture
async def client() -> AsyncGenerator[AsyncClient, None]:
    """Асинхронный HTTP-клиент без авторизации."""
    async with _new_client() as http_client:
        yield http_client


@pytest.fixture
async def admin_client() -> AsyncGenerator[AsyncClient, None]:
    """Клиент с валидной кукой ``admin_session``."""
    async with _new_client() as http_client:
        http_client.cookies.set(ADMIN_SESSION_COOKIE, create_admin_session_token())
        yield http_client
