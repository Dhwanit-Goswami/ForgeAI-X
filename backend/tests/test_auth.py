"""Comprehensive isolated tests for authentication, token lifecycle, RBAC, and admin CLI."""

from collections.abc import Generator
from datetime import datetime, timedelta, timezone

import jwt
import pytest
from fastapi import Depends
from fastapi.testclient import TestClient
from pydantic import ValidationError
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.api.dependencies.auth import require_role
from app.core.config import Settings, get_settings
from app.core.database import Base, get_db
from app.core.security import create_access_token, hash_refresh_token
from app.main import create_app
from app.models.user import AccountStatus, AuthSession, User, UserRole
from app.services.auth_service import create_admin_user, set_account_status


@pytest.fixture()
def test_settings() -> Settings:
    return Settings(
        _env_file=None,
        app_env="test",
        database_url="postgresql+psycopg://test:test@localhost:5432/placementready_test",
        jwt_secret_key="test-only-super-secure-signing-secret-at-least-32-chars",
        jwt_algorithm="HS256",
        access_token_expire_minutes=15,
        refresh_token_expire_days=7,
    )


@pytest.fixture()
def db_session() -> Generator[Session, None, None]:
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)
        engine.dispose()


@pytest.fixture()
def client(db_session: Session, test_settings: Settings) -> Generator[TestClient, None, None]:
    app = create_app(test_settings)

    @app.get("/api/v1/_test/student-only")
    def student_only_route(user: User = Depends(require_role(UserRole.STUDENT))) -> dict[str, str]:
        return {"role": user.role.value, "email": user.email}

    @app.get("/api/v1/_test/admin-only")
    def admin_only_route(user: User = Depends(require_role(UserRole.ADMIN))) -> dict[str, str]:
        return {"role": user.role.value, "email": user.email}

    def _override_get_db() -> Generator[Session, None, None]:
        yield db_session

    app.dependency_overrides[get_db] = _override_get_db
    app.dependency_overrides[get_settings] = lambda: test_settings

    with TestClient(app) as test_client:
        yield test_client


def test_student_registration_and_security_invariants(
    client: TestClient, db_session: Session
) -> None:
    resp = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Aarav Patel",
            "email": "  Aarav.Patel@Example.EDU ",
            "password": "StrongPassword123!",
            "role": "admin",
        },
    )
    assert resp.status_code == 201
    data = resp.json()
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == "aarav.patel@example.edu"
    assert data["user"]["role"] == "student"
    assert data["user"]["status"] == "active"
    assert "password_hash" not in data["user"]

    stored = db_session.scalar(select(User).where(User.email == "aarav.patel@example.edu"))
    assert stored is not None
    assert stored.role == UserRole.STUDENT
    assert stored.password_hash.startswith("$argon2id$")
    assert stored.password_hash != "StrongPassword123!"

    # Duplicate email (even with different casing) is rejected
    dup = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Another User",
            "email": "aarav.patel@example.edu",
            "password": "StrongPassword123!",
        },
    )
    assert dup.status_code == 409

    # Invalid input rejected (short password, invalid email)
    bad_pw = client.post(
        "/api/v1/auth/register",
        json={"full_name": "Short", "email": "short@example.edu", "password": "123"},
    )
    assert bad_pw.status_code == 422

    bad_email = client.post(
        "/api/v1/auth/register",
        json={"full_name": "Bad Email", "email": "not-an-email", "password": "StrongPassword123!"},
    )
    assert bad_email.status_code == 422


def test_login_student_admin_and_generic_failures(
    client: TestClient, db_session: Session, test_settings: Settings
) -> None:
    client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Student One",
            "email": "student1@example.edu",
            "password": "StudentPassword123!",
        },
    )
    admin = create_admin_user(
        db_session,
        test_settings,
        full_name="Placement Admin",
        email="admin@ganpat.edu",
        password="AdminPassword123!",
    )

    student_login = client.post(
        "/api/v1/auth/login",
        json={"email": "STUDENT1@example.edu", "password": "StudentPassword123!"},
    )
    assert student_login.status_code == 200
    assert student_login.json()["user"]["role"] == "student"

    admin_login = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@ganpat.edu", "password": "AdminPassword123!"},
    )
    assert admin_login.status_code == 200
    assert admin_login.json()["user"]["role"] == "admin"

    wrong_pw = client.post(
        "/api/v1/auth/login",
        json={"email": "student1@example.edu", "password": "WrongPassword!"},
    )
    unknown = client.post(
        "/api/v1/auth/login",
        json={"email": "nobody@example.edu", "password": "WrongPassword!"},
    )
    assert wrong_pw.status_code == 401
    assert unknown.status_code == 401
    assert wrong_pw.json() == unknown.json()

    set_account_status(db_session, admin, AccountStatus.INACTIVE)
    inactive_login = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@ganpat.edu", "password": "AdminPassword123!"},
    )
    assert inactive_login.status_code == 401
    assert inactive_login.json() == unknown.json()


def test_access_token_validation_and_expiry(
    client: TestClient, db_session: Session, test_settings: Settings
) -> None:
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Token Tester",
            "email": "token@example.edu",
            "password": "TokenPassword123!",
        },
    ).json()

    me_ok = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {reg['access_token']}"})
    assert me_ok.status_code == 200
    assert me_ok.json()["email"] == "token@example.edu"

    # Expired token rejected
    user = db_session.scalar(select(User).where(User.email == "token@example.edu"))
    assert user is not None
    expired = create_access_token(
        user_id=user.id,
        settings=test_settings,
        expires_delta=timedelta(minutes=-5),
    )
    assert (
        client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {expired}"}).status_code
        == 401
    )

    # Unsigned 'none' algorithm token rejected
    unsigned = jwt.encode(
        {"sub": str(user.id), "token_type": "access"},
        key="",
        algorithm="none",
    )
    assert (
        client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {unsigned}"}).status_code
        == 401
    )

    # Wrong token_type signed with valid secret rejected
    now_ts = int(datetime.now(timezone.utc).timestamp())
    wrong_type = jwt.encode(
        {
            "sub": str(user.id),
            "jti": "test-jti",
            "token_type": "refresh",
            "iat": now_ts,
            "exp": now_ts + 600,
            "iss": test_settings.jwt_issuer,
            "aud": test_settings.jwt_audience,
        },
        test_settings.jwt_secret_key,
        algorithm=test_settings.jwt_algorithm,
    )
    assert (
        client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {wrong_type}"}).status_code
        == 401
    )

    # Wrong issuer / tampered signature rejected
    wrong_issuer = jwt.encode(
        {
            "sub": str(user.id),
            "jti": "test-jti-2",
            "token_type": "access",
            "iat": now_ts,
            "exp": now_ts + 600,
            "iss": "untrusted-issuer",
            "aud": test_settings.jwt_audience,
        },
        test_settings.jwt_secret_key,
        algorithm=test_settings.jwt_algorithm,
    )
    assert (
        client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {wrong_issuer}"}).status_code
        == 401
    )
    assert (
        client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {reg['access_token']}tampered"},
        ).status_code
        == 401
    )


def test_refresh_rotation_reuse_detection_and_logout(
    client: TestClient, db_session: Session
) -> None:
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Session User",
            "email": "session@example.edu",
            "password": "SessionPassword123!",
        },
    ).json()
    raw_refresh_1 = reg["refresh_token"]

    # Raw refresh token is never stored in DB
    stored_1 = db_session.scalar(
        select(AuthSession).where(AuthSession.token_hash == hash_refresh_token(raw_refresh_1))
    )
    assert stored_1 is not None
    assert stored_1.token_hash != raw_refresh_1

    # Rotate refresh token
    refreshed = client.post("/api/v1/auth/refresh", json={"refresh_token": raw_refresh_1})
    assert refreshed.status_code == 200
    raw_refresh_2 = refreshed.json()["refresh_token"]
    assert raw_refresh_2 != raw_refresh_1

    # Reuse of old rotated refresh token is rejected AND revokes all active sessions
    reuse = client.post("/api/v1/auth/refresh", json={"refresh_token": raw_refresh_1})
    assert reuse.status_code == 401

    after_reuse = client.post("/api/v1/auth/refresh", json={"refresh_token": raw_refresh_2})
    assert after_reuse.status_code == 401

    # Login again to test logout and logout-all
    login_1 = client.post(
        "/api/v1/auth/login",
        json={"email": "session@example.edu", "password": "SessionPassword123!"},
    ).json()
    login_2 = client.post(
        "/api/v1/auth/login",
        json={"email": "session@example.edu", "password": "SessionPassword123!"},
    ).json()

    logout_resp = client.post(
        "/api/v1/auth/logout",
        json={"refresh_token": login_1["refresh_token"]},
        headers={"Authorization": f"Bearer {login_1['access_token']}"},
    )
    assert logout_resp.status_code == 200
    assert (
        client.post("/api/v1/auth/refresh", json={"refresh_token": login_1["refresh_token"]}).status_code
        == 401
    )

    # Logout-all revokes remaining sessions
    logout_all_resp = client.post(
        "/api/v1/auth/logout-all",
        headers={"Authorization": f"Bearer {login_2['access_token']}"},
    )
    assert logout_all_resp.status_code == 200
    assert (
        client.post("/api/v1/auth/refresh", json={"refresh_token": login_2["refresh_token"]}).status_code
        == 401
    )


def test_expired_refresh_token_and_inactive_user_refresh_rejected(
    client: TestClient, db_session: Session
) -> None:
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Expiry User",
            "email": "expiry@example.edu",
            "password": "ExpiryPassword123!",
        },
    ).json()

    session = db_session.scalar(
        select(AuthSession).where(AuthSession.token_hash == hash_refresh_token(reg["refresh_token"]))
    )
    assert session is not None
    session.expires_at = datetime.now(timezone.utc) - timedelta(minutes=1)
    db_session.commit()

    assert (
        client.post("/api/v1/auth/refresh", json={"refresh_token": reg["refresh_token"]}).status_code
        == 401
    )


def test_rbac_role_enforcement_and_inactive_user_rejection(
    client: TestClient, db_session: Session, test_settings: Settings
) -> None:
    student_reg = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "RBAC Student",
            "email": "rbac.student@example.edu",
            "password": "StudentPassword123!",
        },
    ).json()
    create_admin_user(
        db_session,
        test_settings,
        full_name="RBAC Admin",
        email="rbac.admin@ganpat.edu",
        password="AdminPassword123!",
    )
    admin_login = client.post(
        "/api/v1/auth/login",
        json={"email": "rbac.admin@ganpat.edu", "password": "AdminPassword123!"},
    ).json()

    # Unauthenticated requests rejected with 401
    assert client.get("/api/v1/_test/student-only").status_code == 401
    assert client.get("/api/v1/_test/admin-only").status_code == 401

    # Student allowed on student route, forbidden on admin route (even with forged header)
    s_headers = {
        "Authorization": f"Bearer {student_reg['access_token']}",
        "X-User-Role": "admin",
    }
    assert client.get("/api/v1/_test/student-only", headers=s_headers).status_code == 200
    assert client.get("/api/v1/_test/admin-only", headers=s_headers).status_code == 403

    # Admin allowed on admin route, forbidden on student-only route
    a_headers = {"Authorization": f"Bearer {admin_login['access_token']}"}
    assert client.get("/api/v1/_test/admin-only", headers=a_headers).status_code == 200
    assert client.get("/api/v1/_test/student-only", headers=a_headers).status_code == 403

    # Deactivated student rejected on protected routes and refresh
    student_user = db_session.scalar(select(User).where(User.email == "rbac.student@example.edu"))
    assert student_user is not None
    set_account_status(db_session, student_user, AccountStatus.INACTIVE)

    assert client.get("/api/v1/auth/me", headers=s_headers).status_code == 403
    assert client.get("/api/v1/_test/student-only", headers=s_headers).status_code == 403
    assert (
        client.post(
            "/api/v1/auth/refresh", json={"refresh_token": student_reg["refresh_token"]}
        ).status_code
        == 401
    )


def test_admin_cli_provisioning_and_production_secret_validation(
    db_session: Session, test_settings: Settings, monkeypatch: pytest.MonkeyPatch
) -> None:
    from app.cli import create_admin

    inputs = iter(["CLI Admin", "cli.admin@ganpat.edu"])
    passwords = iter(["CliAdminPass123!", "CliAdminPass123!"])

    monkeypatch.setattr("builtins.input", lambda _prompt="": next(inputs))
    monkeypatch.setattr("getpass.getpass", lambda _prompt="": next(passwords))
    monkeypatch.setattr(create_admin, "get_settings", lambda: test_settings)
    monkeypatch.setattr(create_admin, "get_session_factory", lambda: (lambda: db_session))

    exit_code = create_admin.main()
    assert exit_code == 0

    created = db_session.scalar(select(User).where(User.email == "cli.admin@ganpat.edu"))
    assert created is not None
    assert created.role == UserRole.ADMIN
    assert created.password_hash.startswith("$argon2id$")

    # Production settings reject default JWT secret, short secret, and unsupported algorithm
    with pytest.raises(ValidationError):
        Settings(
            _env_file=None,
            app_env="production",
            database_url="postgresql+psycopg://prod:secret@db.internal:5432/placementready",
        )
    with pytest.raises(ValidationError):
        Settings(_env_file=None, jwt_secret_key="too-short")
    with pytest.raises(ValidationError):
        Settings(_env_file=None, jwt_algorithm="none")


def test_concurrent_refresh_race_is_blocked_atomically(
    client: TestClient, db_session: Session, monkeypatch: pytest.MonkeyPatch
) -> None:
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "full_name": "Race Tester",
            "email": "race@example.edu",
            "password": "RacePassword123!",
        },
    ).json()

    user = db_session.scalar(select(User).where(User.email == "race@example.edu"))
    assert user is not None

    # Simulate another concurrent transaction winning the UPDATE (rowcount == 0)
    original_execute = db_session.execute

    def _simulate_lost_race(statement, *args, **kwargs):
        result = original_execute(statement, *args, **kwargs)
        if getattr(statement, "is_update", False) and hasattr(statement, "table") and statement.table.name == "auth_sessions":
            class _ZeroRowResult:
                rowcount = 0

            # Only intercept the conditional rotation update (which sets replaced_by_session_id)
            if "replaced_by_session_id" in str(statement):
                return _ZeroRowResult()
        return result

    monkeypatch.setattr(db_session, "execute", _simulate_lost_race)

    resp = client.post("/api/v1/auth/refresh", json={"refresh_token": reg["refresh_token"]})
    assert resp.status_code == 401

    # Verify rollback prevented any second replacement session from being committed,
    # and reuse detection revoked all sessions for the user.
    sessions = db_session.scalars(select(AuthSession).where(AuthSession.user_id == user.id)).all()
    assert len(sessions) == 1
    assert sessions[0].revoked_at is not None
