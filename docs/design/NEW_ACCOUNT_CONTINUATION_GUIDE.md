# PlacementReady — New Account Continuation Guide

**Purpose:** Allow a new Antigravity account to continue **PlacementReady** seamlessly from Phase A5 without needing access to the original Figma account or prior chat history.

---

## 1. Project Overview & Current Status
- **Project:** **PlacementReady** — Career intelligence and skill-gap analysis platform for **Ganpat University** with separate **Student** and **Admin** portals.
- **Core Loop (MVP Priority):** `target role (BA / DA / Project Coordinator) → student profile → curated JD skill-demand analysis (~90 JDs) → reviewed topic assessments → explainable skill-gap report & coverage → prioritized learning roadmap`.
- **Completed Phases:**
  - **Phase A1 & A1.1:** Git initialized (`main`), `.gitignore` verified, v2.3 Product Spec & v2.4 Production Readiness Addendum integrated.
  - **Phase A2:** Python `3.14.0` venv (`backend/.venv/`), FastAPI `PlacementReady API`, `GET /api/v1/health`, `pytest` setup.
  - **Phase A3:** Pydantic `BaseSettings`, SQLAlchemy 2.x `Base` + `get_db()`, Alembic configuration.
  - **Phase A4:** `User` and `AuthSession` models, migration `20261230_0001`, Argon2id password hashing, JWT access tokens (`15m`), atomic rotating SHA-256 refresh tokens (`7d`), `/api/v1/auth/*` endpoints, server-side RBAC (`student` / `admin`), and interactive Admin CLI (`app.cli.create_admin`). **18/18 backend tests passing** (on isolated in-memory SQLite; live PostgreSQL migration not yet run).
  - **Phase A5.0 (Design Handoff):** Figma file inspected, 16 screenshots exported locally, and complete design specs written.
- **Current State:** `frontend/` is **empty**. No frontend code has been generated yet.

---

## 2. Repository & Technology Stack
- **Local Workspace:** `C:\Users\hp\OneDrive\Desktop\MP02`
- **GitHub Repository:** `https://github.com/Dhwanit-Goswami/ForgeAI-X` (branch `main`, latest pushed commit `7c9b38b`, plus uncommitted Phase A5.0 docs/screenshots awaiting user review/commit).
- **Approved Stack:**
  - **Frontend:** React, Vite, JavaScript/JSX, Tailwind CSS, React Router, Axios, Lucide React, Recharts, Vitest.
  - **Backend:** Python `3.14.0`, FastAPI `0.170.1`, Pydantic v2, Pydantic Settings, SQLAlchemy `2.1.10`, Alembic `1.20.1`, `psycopg[binary] 3.3.11`, `argon2-cffi 25.1.0`, `PyJWT 2.15.1`, `pytest 9.2.0`.
  - **Database:** PostgreSQL `18.6` (local service running on `localhost:5432`).

---

## 3. Mandatory Reading Order for the New Account
1. [PROJECT_RULES.md](../../PROJECT_RULES.md) — Engineering, security, RBAC, UI/UX, and phase-gate rules.
2. [FINAL_PROJECT_AUDIT_AND_HANDOFF.md](../reports/FINAL_PROJECT_AUDIT_AND_HANDOFF.md) — Backend status, test results, and security audit summary.
3. [FIGMA_DESIGN_SPECIFICATION.md](./FIGMA_DESIGN_SPECIFICATION.md) — Figma audit findings and screen inventory.
4. [FRONTEND_DESIGN_HANDOFF.md](./FRONTEND_DESIGN_HANDOFF.md) — Complete 33-screen layout, color tokens, typography, and component spec.
5. [SCREENSHOT_INDEX.md](./reference/SCREENSHOT_INDEX.md) & PNGs in `docs/design/reference/student/` and `docs/design/reference/admin/` — **Primary visual references**.
6. [PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf](../reference/PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf) — Authoritative functional & production-readiness spec.

---

## 4. Design Identity & Visual References
- **Strict Identity Rule:** Preserve the **purple-and-white Ganpat University + PlacementReady** enterprise SaaS identity shown in `docs/design/reference/`. Do **not** invent a new color scheme or layout.
- **Core Palette:** Dark navy-purple sidebar (`#0F0A2E` → `#1E1047`), royal purple primary actions (`#6D28D9` / `#7C3AED`), lavender tint (`#F3E8FF`), cool off-white canvas (`#F8F7FC`), crisp white cards (`#FFFFFF`), slate text (`#0F172A` / `#64748B`).
- **Missing Screens to Design Using Existing Identity:**
  - **Authentication:** Login and Student Registration pages (missing from Figma).
  - **UI States:** Loading, Empty, Error, and `403 Permission Denied` states (required by v2.4).
  - **Clipped/Unexported Screens:** 17 Phase 2/3/Admin screens were not exported due to Figma Starter-plan MCP call limits (see [SCREENSHOT_INDEX.md](./reference/SCREENSHOT_INDEX.md)); implement MVP screens first using the 16 exported references.

---

## 5. Backend API & Auth Integration Requirements
- **Base URL:** `/api/v1` (`http://127.0.0.1:8000/api/v1` locally).
- **Existing Endpoints:**
  - `GET /api/v1/health`
  - `POST /api/v1/auth/register` (student only; returns `access_token`, `refresh_token`, `user`)
  - `POST /api/v1/auth/login`
  - `POST /api/v1/auth/refresh` (atomic rotation; reuse revokes all sessions)
  - `POST /api/v1/auth/logout` & `POST /api/v1/auth/logout-all`
  - `GET /api/v1/auth/me`
- **Auth Rules:** Store/attach `Bearer` access token in Axios; handle `401` refresh flow cleanly; use route guards for UX only (RBAC is enforced server-side).

---

## 6. Remaining Phases & Exact Next Steps (Phase A5)
1. **Before coding:** Inspect `git status` and run `backend/.venv/Scripts/python.exe -m pytest -v` (from `backend/`) to confirm baseline `18 passed`.
2. **Phase A5 — Frontend Foundation (Next):**
   - Scaffold `frontend/` with Vite (React + JSX), Tailwind CSS, React Router, Axios, Lucide React, Recharts, and Vitest.
   - Implement design tokens matching `FRONTEND_DESIGN_HANDOFF.md`.
   - Build shared `PortalLayout` (Student & Admin sidebars + top header), reusable primitives (`KpiCard`, `DataTable`, `StatusBadge`, `StateBoundary`), Login/Register pages wired to `/api/v1/auth/*`, and initial Student/Admin Dashboard shells.
   - Verify `npm run build`, ESLint, and Vitest tests pass.
3. **Live PostgreSQL Verification (when ready):** Create `placementready_dev` in PostgreSQL, configure `backend/.env`, run `alembic upgrade head`, and provision an Admin via `python -m app.cli.create_admin`.
4. **Subsequent Phases:** Phase B (Core Intelligence MVP) → Phase C (Admin Operations) → Phase D (Pilot) → Phase E (Production Hardening) → Phase F (Expansion & Optional Loan Planner).
