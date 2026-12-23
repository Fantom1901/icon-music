"""Единый JSON-формат ошибок ``{statusCode, error, message}``."""

from http import HTTPStatus

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException


def default_error_name(status_code: int) -> str:
    try:
        return HTTPStatus(status_code).phrase
    except ValueError:
        return "Error"


class ApiError(Exception):
    """Базовая ошибка API с HTTP-статусом и человекочитаемым сообщением."""

    def __init__(
        self,
        message: str,
        *,
        status_code: int = 400,
        error: str | None = None,
    ) -> None:
        self.message = message
        self.status_code = status_code
        self.error = error or default_error_name(status_code)
        super().__init__(message)


class BadRequestError(ApiError):
    def __init__(self, message: str = "Bad Request") -> None:
        super().__init__(message, status_code=400)


class UnauthorizedError(ApiError):
    def __init__(self, message: str = "Admin session required") -> None:
        super().__init__(message, status_code=401, error="Unauthorized")


class ForbiddenError(ApiError):
    def __init__(self, message: str = "Forbidden") -> None:
        super().__init__(message, status_code=403)


class NotFoundError(ApiError):
    def __init__(self, message: str = "Not Found") -> None:
        super().__init__(message, status_code=404)


class ConflictError(ApiError):
    def __init__(self, message: str = "Conflict") -> None:
        super().__init__(message, status_code=409)


def _format_validation_error(exc: RequestValidationError) -> str:
    errors = exc.errors()
    if not errors:
        return "Validation error"

    first = errors[0]
    location = [str(part) for part in first.get("loc", []) if part not in ("body", "query")]
    field = ".".join(location)
    message = str(first.get("msg", "Invalid value"))
    return f"{field}: {message}" if field else message


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(ApiError)
    async def _handle_api_error(_: Request, exc: ApiError) -> JSONResponse:
        return JSONResponse(
            {
                "statusCode": exc.status_code,
                "error": exc.error,
                "message": exc.message,
            },
            status_code=exc.status_code,
        )

    @app.exception_handler(RequestValidationError)
    async def _handle_validation_error(
        _: Request, exc: RequestValidationError
    ) -> JSONResponse:
        return JSONResponse(
            {
                "statusCode": 422,
                "error": default_error_name(422),
                "message": _format_validation_error(exc),
            },
            status_code=422,
        )

    @app.exception_handler(StarletteHTTPException)
    async def _handle_http_error(
        _: Request, exc: StarletteHTTPException
    ) -> JSONResponse:
        return JSONResponse(
            {
                "statusCode": exc.status_code,
                "error": default_error_name(exc.status_code),
                "message": str(exc.detail),
            },
            status_code=exc.status_code,
        )
