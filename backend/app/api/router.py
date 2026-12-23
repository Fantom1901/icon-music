from fastapi import APIRouter

from app.api.endpoints import content, submissions, upload

api_router = APIRouter()
api_router.include_router(upload.router)
api_router.include_router(submissions.router)
api_router.include_router(content.router)

__all__ = ["api_router"]
