"""Базовые pydantic-схемы с camelCase-алиасами (Refine-контракт)."""

from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    """Базовая модель: snake_case в коде, camelCase в JSON."""

    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )


class UploadedFile(CamelModel):
    """Общий тип загруженного файла: ``{ url, name, size? }``.

    ``url`` необязателен: публичные формы могут присылать только имя файла.
    """

    url: str = ""
    name: str
    size: int | None = None
