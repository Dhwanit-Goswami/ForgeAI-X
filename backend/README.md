# PlacementReady Backend

Minimal FastAPI foundation for PlacementReady (Phase A2). PostgreSQL, SQLAlchemy, Alembic, and authentication are deferred to subsequent phases.

---

## Prerequisites
- Python `3.14.0` (verified compatible with all Phase A2 dependencies)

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

## Run Development Server

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

- **Health Endpoint:** `GET http://127.0.0.1:8000/api/v1/health`
- **Swagger UI:** `http://127.0.0.1:8000/docs`
- **OpenAPI JSON:** `http://127.0.0.1:8000/openapi.json`

---

## Run Automated Tests

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\backend
.\.venv\Scripts\python.exe -m pytest -v
```
