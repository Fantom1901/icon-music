"""Интеграционные тесты публичных и админских эндпоинтов API."""

from pathlib import Path

from httpx import AsyncClient

from app.services.storage import upload_directory

TRACK_PAYLOAD = {
    "artist": "Test Artist",
    "title": "Test Track",
    "duration": "3:30",
    "yandexMusicUrl": "https://music.yandex.ru/album/1/track/1",
    "order": 1,
}


async def test_create_demo_is_public_and_camel_case(client: AsyncClient) -> None:
    response = await client.post(
        "/api/demos",
        json={"name": "Иван", "phone": "+70000000000", "demos": [{"name": "demo.mp3"}]},
    )

    assert response.status_code == 201
    body = response.json()
    assert body["name"] == "Иван"
    assert body["status"] == "new"
    # Контракт Refine: ответ в camelCase, а не snake_case.
    assert "submittedAt" in body
    assert "submitted_at" not in body


async def test_list_demos_without_cookie_returns_401(client: AsyncClient) -> None:
    response = await client.get("/api/demos")

    assert response.status_code == 401


async def test_list_demos_with_admin_cookie_returns_200_and_count(
    client: AsyncClient, admin_client: AsyncClient
) -> None:
    await client.post("/api/demos", json={"name": "A", "phone": "1", "demos": []})

    response = await admin_client.get("/api/demos")

    assert response.status_code == 200
    assert response.headers["X-Total-Count"] == "1"
    assert len(response.json()) == 1


async def test_tracks_full_crud_flow(
    client: AsyncClient, admin_client: AsyncClient
) -> None:
    # Публичный список доступен без авторизации.
    assert (await client.get("/api/tracks")).status_code == 200

    # Создание требует админ-сессию.
    assert (await client.post("/api/tracks", json=TRACK_PAYLOAD)).status_code == 401

    created = await admin_client.post("/api/tracks", json=TRACK_PAYLOAD)
    assert created.status_code == 201
    track = created.json()
    assert track["yandexMusicUrl"] == TRACK_PAYLOAD["yandexMusicUrl"]
    track_id = track["id"]

    patched = await admin_client.patch(f"/api/tracks/{track_id}", json={"title": "Updated"})
    assert patched.status_code == 200
    assert patched.json()["title"] == "Updated"

    deleted = await admin_client.delete(f"/api/tracks/{track_id}")
    assert deleted.status_code == 200
    assert (await client.get("/api/tracks")).json() == []


async def test_upload_requires_admin_and_saves_file(
    client: AsyncClient, admin_client: AsyncClient
) -> None:
    def build_files() -> dict[str, tuple[str, bytes, str]]:
        return {"file": ("test-demo.mp3", b"binary-audio-data", "audio/mpeg")}

    assert (await client.post("/api/upload", files=build_files())).status_code == 401

    response = await admin_client.post("/api/upload", files=build_files())
    assert response.status_code == 200

    body = response.json()
    assert body["name"] == "test-demo.mp3"
    assert body["size"] == len(b"binary-audio-data")

    stored_file = Path(upload_directory()) / body["url"].rsplit("/", 1)[-1]
    assert stored_file.exists()

    stored_file.unlink()
    assert not stored_file.exists()
