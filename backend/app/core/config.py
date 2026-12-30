"""Application configuration with development/production separation."""

import os
from functools import lru_cache
from typing import Literal

from pydantic import BaseModel, Field


class Settings(BaseModel):
    """Typed application settings loaded from environment variables."""

    app_name: str = Field(default="PlacementReady API")
    app_version: str = Field(default="0.1.0")
    app_env: Literal["development", "production", "test"] = Field(default="development")
    api_v1_prefix: str = Field(default="/api/v1")
    debug: bool = Field(default=True)
    docs_enabled: bool = Field(default=True)

    @property
    def is_production(self) -> bool:
        """Return True when running in production mode."""
        return self.app_env == "production"


def _parse_bool(value: str | None, default: bool) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


@lru_cache
def get_settings() -> Settings:
    """Build and cache application settings from environment variables."""
    raw_env = os.getenv("APP_ENV", "development").strip().lower()
    app_env: Literal["development", "production", "test"]
    if raw_env in {"development", "production", "test"}:
        app_env = raw_env  # type: ignore[assignment]
    else:
        app_env = "development"

    is_prod = app_env == "production"
    return Settings(
        app_name=os.getenv("APP_NAME", "PlacementReady API"),
        app_version=os.getenv("APP_VERSION", "0.1.0"),
        app_env=app_env,
        api_v1_prefix=os.getenv("API_V1_PREFIX", "/api/v1"),
        debug=_parse_bool(os.getenv("APP_DEBUG"), default=not is_prod),
        docs_enabled=_parse_bool(os.getenv("DOCS_ENABLED"), default=not is_prod),
    )
