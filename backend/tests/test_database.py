"""Isolated unit tests for database settings, SQLAlchemy 2.x setup, and Alembic config."""

from pathlib import Path
from unittest.mock import MagicMock

import pytest
from alembic.config import Config
from alembic.script import ScriptDirectory
from pydantic import ValidationError

from app.core.config import Settings
from app.core.database import Base, create_db_engine, get_db


def test_settings_default_development_database_config() -> None:
    settings = Settings(_env_file=None)
    assert settings.database_url.startswith("postgresql+psycopg://")
    assert settings.db_pool_size == 5
    assert settings.db_max_overflow == 10
    assert settings.debug is True
    assert settings.is_docs_enabled is True


def test_settings_rejects_empty_or_non_postgres_database_url() -> None:
    with pytest.raises(ValidationError):
        Settings(_env_file=None, database_url="")

    with pytest.raises(ValidationError):
        Settings(_env_file=None, database_url="sqlite:///./local.db")


def test_settings_rejects_default_database_url_in_production() -> None:
    with pytest.raises(ValidationError):
        Settings(_env_file=None, app_env="production")

    prod = Settings(
        _env_file=None,
        app_env="production",
        database_url="postgresql+psycopg://prod_user:strong_secret@db.internal:5432/placementready",
        jwt_secret_key="prod-test-secret-key-at-least-32-characters-long",
    )
    assert prod.is_production is True
    assert prod.debug is False
    assert prod.is_docs_enabled is False


def test_create_db_engine_uses_psycopg_and_conservative_pooling() -> None:
    settings = Settings(
        _env_file=None,
        database_url="postgresql+psycopg://test_user:test_pass@localhost:5432/placementready_test",
        db_pool_size=3,
        db_max_overflow=5,
    )
    engine = create_db_engine(settings)
    try:
        assert engine.dialect.name == "postgresql"
        assert engine.dialect.driver == "psycopg"
        assert engine.pool.size() == 3
        assert engine.pool._max_overflow == 5
    finally:
        engine.dispose()


def test_get_db_dependency_closes_and_rolls_back_on_error(monkeypatch: pytest.MonkeyPatch) -> None:
    mock_session = MagicMock()
    mock_factory = MagicMock(return_value=mock_session)
    monkeypatch.setattr("app.core.database.get_session_factory", lambda: mock_factory)

    gen = get_db()
    yielded = next(gen)
    assert yielded is mock_session

    with pytest.raises(StopIteration):
        next(gen)
    mock_session.close.assert_called_once()
    mock_session.rollback.assert_not_called()

    mock_session.reset_mock()
    gen_err = get_db()
    next(gen_err)
    with pytest.raises(RuntimeError):
        gen_err.throw(RuntimeError("simulated failure"))
    mock_session.rollback.assert_called_once()
    mock_session.close.assert_called_once()


def test_alembic_config_and_metadata_discovery() -> None:
    backend_dir = Path(__file__).resolve().parents[1]
    alembic_ini = backend_dir / "alembic.ini"
    assert alembic_ini.exists()

    alembic_cfg = Config(str(alembic_ini))
    alembic_cfg.set_main_option("script_location", str(backend_dir / "alembic"))
    script_dir = ScriptDirectory.from_config(alembic_cfg)

    assert Path(script_dir.dir).resolve() == (backend_dir / "alembic").resolve()
    assert script_dir.get_heads() == ["20261230_0001"]
    assert Base.metadata is not None
