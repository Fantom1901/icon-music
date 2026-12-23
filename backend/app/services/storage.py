"""Сохранение загружаемых файлов в ``settings.upload_dir``."""

from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile

from app.core.config import settings


def upload_directory() -> Path:
    path = Path(settings.upload_dir)
    path.mkdir(parents=True, exist_ok=True)
    return path


async def save_upload(file: UploadFile) -> dict[str, object]:
    """Сохраняет файл и возвращает ``{url, name, size}``."""
    original_name = file.filename or "file"
    suffix = Path(original_name).suffix
    stored_name = f"{uuid4().hex}{suffix}"
    content = await file.read()
    (upload_directory() / stored_name).write_bytes(content)

    base = settings.public_base_url.rstrip("/")
    return {
        "url": f"{base}/uploads/{stored_name}",
        "name": original_name,
        "size": len(content),
    }
