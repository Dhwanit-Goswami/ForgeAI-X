# PlacementReady Backend

FastAPI + SQLAlchemy 2.x + Alembic backend foundation for PlacementReady (Phase A3).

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

## Safe Local PostgreSQL Setup & Configuration
1. Create a dedicated local development database (for example `placementready_dev`) using `psql` or pgAdmin without modifying unrelated databases.
2. Edit `backend\.env` and replace the placeholder credentials in `DATABASE_URL`:
   ```env
   DATABASE_URL="postgresql+psycopg://YOUR_DB_USER:YOUR_DB_PASSWORD@localhost:5432/placementready_dev"
   ```
3. Check PostgreSQL readiness:
   ```powershell
   pg_isready -h localhost -p 5432
   ```

---

## Run Development Server

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

- **Health Endpoint:** `GET http://127.0.0.1:8000/api/v1/health`
- **Swagger UI:** `http://127.0.0.1:8000/docs`
- **OpenAPI JSON:** `http://127.0.0.1:8000/openapi.json`

---

## Alembic Migrations

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m alembic heads
.\.venv\Scripts\python.exe -m alembic current
.\.venv\Scripts\python.exe -m alembic upgrade head
```

*(Note: No business tables or initial revision exist in Phase A3; models and migrations begin in Phase B.)*

---

## Run Automated Tests

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m pytest -v
```
