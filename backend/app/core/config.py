from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/iconmusic"
    admin_password: str = "admin123"
    cors_origins: list[str] = ["http://localhost:3000"]
    public_base_url: str = "http://localhost:8000"
    upload_dir: str = "uploads"

    telegram_bot_token: str = ""
    telegram_chat_id: str = ""


settings = Settings()
