"""Authentication, session rotation, and user provisioning service."""

from datetime import datetime, timedelta, timezone

from fastapi import HTTPException, status
from sqlalchemy import select, update
from sqlalchemy.orm import Session

from app.core.config import Settings
from app.core.security import (
    create_access_token,
    generate_refresh_token,
    hash_password,
    hash_refresh_token,
    verify_password,
)
from app.models.user import AccountStatus, AuthSession, User, UserRole
from app.schemas.auth import StudentRegisterRequest


def _utc_now() -> datetime:
    return datetime.now(timezone.utc)


def _ensure_utc(dt: datetime) -> datetime:
    """Normalize naive datetimes (e.g., from SQLite) to UTC-aware."""
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


def register_student(db: Session, settings: Settings, payload: StudentRegisterRequest) -> User:
    """Register a new student account, always enforcing the student role server-side."""
    if len(payload.password) < settings.password_min_length:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail=f"Password must be at least {settings.password_min_length} characters long.",
        )

    normalized_email = User.normalize_email(payload.email)
    existing = db.scalar(select(User).where(User.email == normalized_email))
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    user = User(
        full_name=payload.full_name.strip(),
        email=normalized_email,
        password_hash=hash_password(payload.password),
        role=UserRole.STUDENT,
        status=AccountStatus.ACTIVE,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def create_admin_user(
    db: Session,
    settings: Settings,
    *,
    full_name: str,
    email: str,
    password: str,
) -> User:
    """Create an admin user through a trusted management operation."""
    if len(password) < settings.password_min_length:
        raise ValueError(f"Password must be at least {settings.password_min_length} characters long.")

    normalized_email = User.normalize_email(email)
    existing = db.scalar(select(User).where(User.email == normalized_email))
    if existing is not None:
        raise ValueError(f"An account with email '{normalized_email}' already exists.")

    admin = User(
        full_name=full_name.strip(),
        email=normalized_email,
        password_hash=hash_password(password),
        role=UserRole.ADMIN,
        status=AccountStatus.ACTIVE,
    )
    db.add(admin)
    db.commit()
    db.refresh(admin)
    return admin


def authenticate_user(db: Session, email: str, password: str) -> User:
    """Verify credentials without revealing whether the email exists."""
    normalized_email = User.normalize_email(email)
    user = db.scalar(select(User).where(User.email == normalized_email))

    if user is None or not verify_password(password, user.password_hash) or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


def issue_token_pair(db: Session, settings: Settings, user: User) -> tuple[str, str, int]:
    """Create a persistent refresh session and issue an access + refresh token pair."""
    raw_refresh = generate_refresh_token()
    expires_at = _utc_now() + timedelta(days=settings.refresh_token_expire_days)

    session = AuthSession(
        user_id=user.id,
        token_hash=hash_refresh_token(raw_refresh),
        expires_at=expires_at,
    )
    db.add(session)
    db.commit()

    access_token = create_access_token(user_id=user.id, settings=settings)
    expires_in = settings.access_token_expire_minutes * 60
    return access_token, raw_refresh, expires_in


def refresh_session(
    db: Session,
    settings: Settings,
    raw_refresh_token: str,
) -> tuple[User, str, str, int]:
    """Validate and atomically rotate a refresh token; revoke all user sessions on reuse."""
    token_digest = hash_refresh_token(raw_refresh_token)
    stmt = select(AuthSession).where(AuthSession.token_hash == token_digest)
    bind = db.get_bind()
    if bind is not None and bind.dialect.name == "postgresql":
        stmt = stmt.with_for_update()

    existing = db.scalar(stmt)

    if existing is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    now = _utc_now()

    if existing.revoked_at is not None:
        # Refresh token reuse detected: revoke all active sessions for this user.
        revoke_all_user_sessions(db, existing.user_id)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has been revoked.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if _ensure_utc(existing.expires_at) <= now:
        existing.revoked_at = now
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has expired.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = db.get(User, existing.user_id)
    if user is None or not user.is_active:
        revoke_all_user_sessions(db, existing.user_id)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account is inactive or unavailable.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    new_raw_refresh = generate_refresh_token()
    new_session = AuthSession(
        user_id=user.id,
        token_hash=hash_refresh_token(new_raw_refresh),
        expires_at=now + timedelta(days=settings.refresh_token_expire_days),
    )
    db.add(new_session)
    db.flush()

    # Atomic conditional update ensures only one concurrent request can rotate this token.
    updated = db.execute(
        update(AuthSession)
        .where(AuthSession.id == existing.id, AuthSession.revoked_at.is_(None))
        .values(
            last_used_at=now,
            revoked_at=now,
            replaced_by_session_id=new_session.id,
        )
    )
    if (updated.rowcount or 0) != 1:
        db.rollback()
        revoke_all_user_sessions(db, existing.user_id)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token has been revoked.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    db.commit()

    access_token = create_access_token(user_id=user.id, settings=settings)
    expires_in = settings.access_token_expire_minutes * 60
    return user, access_token, new_raw_refresh, expires_in


def logout_session(db: Session, user: User, raw_refresh_token: str) -> None:
    """Revoke the specified refresh session belonging to the authenticated user."""
    token_digest = hash_refresh_token(raw_refresh_token)
    session = db.scalar(
        select(AuthSession).where(
            AuthSession.token_hash == token_digest,
            AuthSession.user_id == user.id,
        )
    )
    if session is None or session.revoked_at is not None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or already revoked session.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    now = _utc_now()
    session.last_used_at = now
    session.revoked_at = now
    db.commit()


def revoke_all_user_sessions(db: Session, user_id) -> int:
    """Revoke all active refresh sessions for the given user."""
    now = _utc_now()
    result = db.execute(
        update(AuthSession)
        .where(AuthSession.user_id == user_id, AuthSession.revoked_at.is_(None))
        .values(revoked_at=now)
    )
    db.commit()
    return int(result.rowcount or 0)


def set_account_status(db: Session, user: User, new_status: AccountStatus) -> User:
    """Activate or deactivate a user account; revokes all sessions on deactivation."""
    user.status = new_status
    db.add(user)
    db.commit()
    db.refresh(user)
    if new_status == AccountStatus.INACTIVE:
        revoke_all_user_sessions(db, user.id)
    return user
