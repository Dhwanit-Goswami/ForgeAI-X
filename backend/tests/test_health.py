"""Automated tests for PlacementReady API foundation and health check."""

from fastapi.testclient import TestClient

from app.core.config import Settings
from app.main import app, create_app

client = TestClient(app)


def test_app_starts_and_health_returns_200() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload == {
        "status": "ok",
        "service": "PlacementReady API",
        "version": "0.1.0",
        "environment": "development",
    }


def test_openapi_and_docs_available() -> None:
    openapi_resp = client.get("/openapi.json")
    assert openapi_resp.status_code == 200
    schema = openapi_resp.json()
    assert schema["info"]["title"] == "PlacementReady API"
    assert "/api/v1/health" in schema["paths"]

    docs_resp = client.get("/docs")
    assert docs_resp.status_code == 200


def test_invalid_route_returns_structured_404() -> None:
    response = client.get("/api/v1/does-not-exist")
    assert response.status_code == 404
    payload = response.json()
    assert payload["error"]["code"] == "HTTP_404"
    assert "message" in payload["error"]


def test_production_config_disables_docs_and_debug() -> None:
    prod_settings = Settings(
        _env_file=None,
        app_env="production",
        database_url="postgresql+psycopg://prod_user:prod_pass@localhost:5432/placementready_prod",
        jwt_secret_key="prod-test-secret-key-at-least-32-characters-long",
    )
    prod_app = create_app(prod_settings)
    prod_client = TestClient(prod_app)

    assert prod_client.get("/api/v1/health").status_code == 200
    assert prod_client.get("/openapi.json").status_code == 404
    assert prod_client.get("/docs").status_code == 404
