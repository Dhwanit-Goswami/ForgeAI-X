# PlacementReady Backend

FastAPI + SQLAlchemy 2.x + Alembic + Argon2id/JWT Auth & RBAC backend for PlacementReady (Phase A4).

---

## Prerequisites
- Python `3.14.0`
- PostgreSQL `18.6` (local service running on port `5432`)

---

## Setup (Windows PowerShell)

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
```

---

## Environment Variables
Configure `backend\.env` (never commit `.env` to Git):
- `DATABASE_URL`: PostgreSQL Psycopg 3 connection string (`postgresql+psycopg://USER:PASSWORD@localhost:5432/placementready_dev`)
- `JWT_SECRET_KEY`: Random secret (≥ 32 chars; production rejects default placeholders)
- `JWT_ALGORITHM`: `HS256` (allowed: `HS256`, `HS384`, `HS512`)
- `JWT_ISSUER` / `JWT_AUDIENCE`: `placementready-api` / `placementready-clients`
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Default `15`
- `REFRESH_TOKEN_EXPIRE_DAYS`: Default `7`
- `PASSWORD_MIN_LENGTH`: Default `8`

---

## Alembic Migrations

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m alembic heads
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m alembic upgrade head
```

---

## Authentication, Token Lifecycle & RBAC

### Endpoints (`/api/v1`)
- `POST /api/v1/auth/register` — Public student registration (`student` role enforced server-side)
- `POST /api/v1/auth/login` — Student/Admin sign-in (generic `401` on invalid credentials or inactive account)
- `POST /api/v1/auth/refresh` — Rotates refresh token; revokes all user sessions on token reuse
- `POST /api/v1/auth/logout` — Revokes the current refresh session
- `POST /api/v1/auth/logout-all` — Revokes all active refresh sessions for the user
- `GET /api/v1/auth/me` — Returns authenticated user profile (no `password_hash`)

### Logout & Access-Token Revocation Window
- Refresh tokens are stored as SHA-256 hashes in `auth_sessions` and are immediately invalidated on `logout`, `logout-all`, rotation, or account deactivation.
- Access tokens are stateless short-lived JWTs (default **15 minutes**). Once issued, an access token remains valid until its `exp` claim expires (maximum remaining window: `ACCESS_TOKEN_EXPIRE_MINUTES`), after which refresh is blocked by the revoked session.

### Role-Based Access Control
- Server-side dependencies in `app/api/dependencies/auth.py`: `get_current_user`, `require_active_user`, and `require_role("student" | "admin")`.
- Unauthenticated requests return `401`; inactive accounts or insufficient roles return `403`.

---

## Secure Admin Provisioning (CLI)
There is **no** public Admin registration endpoint and no auto-seeded default admin. Create an Admin account interactively (password is hidden via `getpass`):

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m app.cli.create_admin
```

---

## Run Development Server & Automated Tests

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Run the complete test suite (including authentication & RBAC tests):

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m pytest -v
```
