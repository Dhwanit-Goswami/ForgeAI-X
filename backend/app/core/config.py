"""Application configuration using Pydantic Settings with dev/prod separation."""

from functools import lru_cache
from typing import Literal

from pydantic import Field, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

_DEFAULT_DEV_DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/placementready_dev"
_DEFAULT_DEV_JWT_SECRET = "dev-only-insecure-secret-do-not-use-in-production-32chars"
_ALLOWED_JWT_ALGORITHMS = {"HS256", "HS384", "HS512"}


class Settings(BaseSettings):
    """Typed application settings loaded from environment variables and optional .env."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = Field(default="PlacementReady API")
    app_version: str = Field(default="0.1.0")
    app_env: Literal["development", "production", "test"] = Field(default="development")
    api_v1_prefix: str = Field(default="/api/v1")
    app_debug: bool | None = Field(default=None)
    docs_enabled: bool | None = Field(default=None)

    database_url: str = Field(default=_DEFAULT_DEV_DATABASE_URL)
    db_pool_size: int = Field(default=5, ge=1, le=50)
    db_max_overflow: int = Field(default=10, ge=0, le=100)
    db_pool_timeout: int = Field(default=30, ge=1, le=300)
    db_pool_recycle: int = Field(default=1800, ge=60)
    db_echo: bool = Field(default=False)

    jwt_secret_key: str = Field(default=_DEFAULT_DEV_JWT_SECRET)
    jwt_algorithm: str = Field(default="HS256")
    jwt_issuer: str = Field(default="placementready-api")
    jwt_audience: str = Field(default="placementready-clients")
    access_token_expire_minutes: int = Field(default=15, ge=1, le=120)
    refresh_token_expire_days: int = Field(default=7, ge=1, le=90)
    password_min_length: int = Field(default=8, ge=8, le=128)

    @property
    def debug(self) -> bool:
        """Return debug flag, defaulting to False in production."""
        if self.app_debug is not None:
            return self.app_debug
        return self.app_env != "production"

    @property
    def is_docs_enabled(self) -> bool:
        """Return OpenAPI docs flag, defaulting to False in production."""
        if self.docs_enabled is not None:
            return self.docs_enabled
        return self.app_env != "production"

    @property
    def is_production(self) -> bool:
        """Return True when running in production mode."""
        return self.app_env == "production"

    @field_validator("database_url")
    @classmethod
    def validate_database_url(cls, value: str) -> str:
        """Ensure database_url is non-empty and targets PostgreSQL."""
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("DATABASE_URL must not be empty.")
        if not cleaned.startswith(("postgresql+psycopg://", "postgresql://")):
            raise ValueError(
                "DATABASE_URL must use a PostgreSQL scheme (e.g., postgresql+psycopg://...)."
            )
        return cleaned

    @field_validator("jwt_algorithm")
    @classmethod
    def validate_jwt_algorithm(cls, value: str) -> str:
        """Allow only explicit HMAC algorithms; reject 'none' or arbitrary algorithms."""
        alg = value.strip().upper()
        if alg not in _ALLOWED_JWT_ALGORITHMS:
            raise ValueError(f"Unsupported JWT algorithm: {value}. Allowed: {_ALLOWED_JWT_ALGORITHMS}")
        return alg

    @field_validator("jwt_secret_key")
    @classmethod
    def validate_jwt_secret(cls, value: str) -> str:
        """Ensure JWT signing secret has sufficient length."""
        cleaned = value.strip()
        if len(cleaned) < 32:
            raise ValueError("JWT_SECRET_KEY must be at least 32 characters long.")
        return cleaned

    @model_validator(mode="after")
    def validate_production_settings(self) -> "Settings":
        """Reject insecure default database credentials and JWT secrets in production."""
        if self.app_env == "production":
            if self.database_url == _DEFAULT_DEV_DATABASE_URL or "USER:PASSWORD" in self.database_url:
                raise ValueError(
                    "Production environment requires an explicit, non-default DATABASE_URL."
                )
            if (
                self.jwt_secret_key == _DEFAULT_DEV_JWT_SECRET
                or "CHANGE_ME" in self.jwt_secret_key.upper()
            ):
                raise ValueError(
                    "Production environment requires an explicit, non-default JWT_SECRET_KEY."
                )
        return self


@lru_cache
def get_settings() -> Settings:
    """Build and cache application settings."""
    return Settings()
