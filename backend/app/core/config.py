from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "AgroGuard"
    APP_ENV: str = "development"
    MODEL_PATH: str = "data/models/best.pt"
    LOG_LEVEL: str = "INFO"

    # Pydantic V2 style config
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
