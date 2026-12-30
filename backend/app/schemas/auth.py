"""Authentication and user profile schemas."""

import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.user import AccountStatus, UserRole


class StudentRegisterRequest(BaseModel):
    """Public registration payload for student accounts."""

    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginRequest(BaseModel):
    """Email and password login payload."""

    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class RefreshTokenRequest(BaseModel):
    """Payload containing a raw refresh token."""

    refresh_token: str = Field(min_length=16, max_length=512)


class UserPublic(BaseModel):
    """Public user representation (never exposes password_hash)."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    full_name: str
    email: EmailStr
    role: UserRole
    status: AccountStatus
    created_at: datetime
    updated_at: datetime


class TokenResponse(BaseModel):
    """Access + refresh token bundle with authenticated user metadata."""

    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int
    user: UserPublic


class MessageResponse(BaseModel):
    """Simple confirmation message response."""

    message: str
