"""Загрузка файлов ``POST /api/upload`` (только админ-сессия)."""

from fastapi import APIRouter, Depends, File, UploadFile

from app.api.deps import require_admin
from app.services.storage import save_upload

router = APIRouter(tags=["upload"])


@router.post("/upload", dependencies=[Depends(require_admin)])
async def upload_file(file: UploadFile = File(...)) -> dict[str, object]:
    return await save_upload(file)
