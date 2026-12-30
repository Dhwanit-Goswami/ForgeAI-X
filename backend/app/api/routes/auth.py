"""Authentication and session lifecycle API routes."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.dependencies.auth import require_active_user
from app.core.config import Settings, get_settings
from app.core.database import get_db
from app.models.user import User
from app.schemas.auth import (
    LoginRequest,
    MessageResponse,
    RefreshTokenRequest,
    StudentRegisterRequest,
    TokenResponse,
    UserPublic,
)
from app.services.auth_service import (
    authenticate_user,
    issue_token_pair,
    logout_session,
    refresh_session,
    register_student,
    revoke_all_user_sessions,
)

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/register",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new student account",
)
def register(
    payload: StudentRegisterRequest,
    db: Session = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> TokenResponse:
    """Register a student (role is always assigned server-side) and issue initial tokens."""
    user = register_student(db, settings, payload)
    access_token, refresh_token, expires_in = issue_token_pair(db, settings, user)
    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        expires_in=expires_in,
        user=UserPublic.model_validate(user),
    )


@router.post("/login", response_model=TokenResponse, summary="Sign in with email and password")
def login(
    payload: LoginRequest,
    db: Session = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> TokenResponse:
    """Authenticate an active student or admin and issue access + refresh tokens."""
    user = authenticate_user(db, payload.email, payload.password)
    access_token, refresh_token, expires_in = issue_token_pair(db, settings, user)
    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        expires_in=expires_in,
        user=UserPublic.model_validate(user),
    )


@router.post("/refresh", response_model=TokenResponse, summary="Rotate refresh token")
def refresh(
    payload: RefreshTokenRequest,
    db: Session = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> TokenResponse:
    """Rotate a valid refresh token and return a fresh access + refresh token pair."""
    user, access_token, new_refresh, expires_in = refresh_session(
        db, settings, payload.refresh_token
    )
    return TokenResponse(
        access_token=access_token,
        refresh_token=new_refresh,
        expires_in=expires_in,
        user=UserPublic.model_validate(user),
    )


@router.post("/logout", response_model=MessageResponse, summary="Revoke current refresh session")
def logout(
    payload: RefreshTokenRequest,
    current_user: User = Depends(require_active_user),
    db: Session = Depends(get_db),
) -> MessageResponse:
    """Revoke the current refresh session for the authenticated user."""
    logout_session(db, current_user, payload.refresh_token)
    return MessageResponse(message="Session revoked successfully.")


@router.post(
    "/logout-all",
    response_model=MessageResponse,
    summary="Revoke all active refresh sessions",
)
def logout_all(
    current_user: User = Depends(require_active_user),
    db: Session = Depends(get_db),
) -> MessageResponse:
    """Revoke all active refresh sessions for the authenticated user."""
    revoked_count = revoke_all_user_sessions(db, current_user.id)
    return MessageResponse(message=f"Revoked {revoked_count} active session(s).")


@router.get("/me", response_model=UserPublic, summary="Get authenticated user profile")
def get_me(current_user: User = Depends(require_active_user)) -> UserPublic:
    """Return the authenticated user's public profile."""
    return UserPublic.model_validate(current_user)
