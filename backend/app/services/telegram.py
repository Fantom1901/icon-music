"""Асинхронные уведомления о новых заявках в Telegram.

Если ``TELEGRAM_BOT_TOKEN`` пустой — уведомления тихо пропускаются.
Любые ошибки Telegram не должны ломать ответ API.
"""

import logging
from typing import Any

import httpx

from app.core.config import settings

logger = logging.getLogger(__name__)

TELEGRAM_API = "https://api.telegram.org"


def _format_message(resource: str, data: dict[str, Any]) -> str:
    lines = [f"📥 Новая заявка: {resource}"]
    for key, value in data.items():
        if value in (None, "", [], {}):
            continue
        lines.append(f"• {key}: {value}")
    return "\n".join(lines)


async def notify_new_submission(resource: str, data: dict[str, Any]) -> None:
    token = settings.telegram_bot_token.strip()
    chat_id = settings.telegram_chat_id.strip()

    if not token or not chat_id:
        return

    url = f"{TELEGRAM_API}/bot{token}/sendMessage"
    payload = {"chat_id": chat_id, "text": _format_message(resource, data)}

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            await client.post(url, json=payload)
    except Exception:  # noqa: BLE001 - уведомление не должно ломать запрос
        logger.warning("Не удалось отправить уведомление в Telegram", exc_info=True)
