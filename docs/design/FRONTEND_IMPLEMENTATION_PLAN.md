# PlacementReady — Frontend Implementation Plan (Phase A5.1)

**Workspace:** `C:\Users\hp\OneDrive\Desktop\MP02`  
**GitHub:** `https://github.com/Dhwanit-Goswami/ForgeAI-X`  
**Status:** Planning Document Only *(No frontend code generated yet; awaiting approval for Phase A5.2)*

---

## 1. Repository & Backend Assessment

### 1.1 Current State (Verified)
- **Git:** Branch `main` (tracking `origin/main`, latest commit `7c9b38b`). Working tree has untracked `docs/design/` and `docs/reports/FINAL_PROJECT_AUDIT_AND_HANDOFF.md` from Phase A5.0/audit handoff.
- **Frontend (`frontend/`):** Completely empty — no `package.json`, Vite config, or React source files exist.
- **Backend (`backend/`):**
  - FastAPI `0.170.1` + Pydantic v2 + SQLAlchemy `2.1.10` + Alembic `1.20.1` + `psycopg[binary] 3.3.11` + `argon2-cffi 25.1.0` + `PyJWT 2.15.1` on Python `3.14.0`.
  - **Implemented Endpoints (`/api/v1`):**
    - `GET /api/v1/health`
    - `POST /api/v1/auth/register` (student only; returns `TokenResponse`)
    - `POST /api/v1/auth/login` (student/admin; returns `TokenResponse`)
    - `POST /api/v1/auth/refresh` (atomic rotation; reuse revokes all user sessions)
    - `POST /api/v1/auth/logout` & `POST /api/v1/auth/logout-all`
    - `GET /api/v1/auth/me` (returns `UserPublic`)
  - **RBAC:** Server-side `get_current_user`, `require_active_user`, `require_role("student" | "admin")`.
  - **Tests:** `18/18` passing via `pytest` (using isolated in-memory SQLite for auth/session tests).
- **PostgreSQL & Unfinished Integration:**
  - PostgreSQL `18.6` is running on `localhost:5432`, **but** `backend/.env` and a dedicated `placementready_dev`/`placementready_test` DB have not been created yet, so `alembic upgrade head` (`20261230_0001`) and live PostgreSQL integration tests remain unexecuted.
  - **CORS Note:** `backend/app/main.py` does not yet configure `CORSMiddleware` for the Vite dev origin (`http://localhost:5173`); this must be configured (or proxied via Vite dev server `/api` proxy) during Phase A5.2.

---

## 2. Frontend Architecture

- **Framework & Build:** React + Vite + **TypeScript** (`.tsx` / `.ts`) for strict typed API contracts per v2.4 Section 2 (`"Use reusable components and typed API contracts"`). *(Supersedes earlier v2.2 JSX mention.)*
- **Styling:** Tailwind CSS implementing the **Ganpat University + PlacementReady** purple-and-white enterprise SaaS design system (`docs/design/reference/`).
- **Routing:** React Router (`BrowserRouter`) with three route zones:
  - Public auth routes (`/login`, `/register`)
  - Student Portal (`/student/*`) wrapped in `ProtectedRoute` + `RoleGuard(allowed="student")` + `StudentLayout`
  - Admin Portal (`/admin/*`) wrapped in `ProtectedRoute` + `RoleGuard(allowed="admin")` + `AdminLayout`
- **API Layer:** Centralized Axios client with typed request/response interfaces matching `backend/app/schemas/auth.py` and automatic `401` single-flight token refresh interceptor.

---

## 3. Recommended Folder Structure (`frontend/`)

```text
frontend/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── .env.example
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css                  # Tailwind directives + CSS design tokens
│   ├── api/
│   │   ├── client.ts              # Axios instance, auth header & 401 refresh interceptor
│   │   ├── authApi.ts             # /auth/register, /login, /refresh, /logout, /me
│   │   └── healthApi.ts           # /health
│   ├── context/
│   │   └── AuthContext.tsx        # User session, role, login/register/logout actions
│   ├── types/
│   │   ├── auth.ts                # UserPublic, TokenResponse, LoginRequest, RegisterRequest
│   │   └── common.ts              # ApiError, PaginationMeta, AsyncState
│   ├── components/
│   │   ├── layout/
│   │   │   ├── PortalLayout.tsx   # Fixed dark purple sidebar + top header + main outlet
│   │   │   ├── Sidebar.tsx
│   │   │   └── TopHeader.tsx      # Search (Ctrl+K), notifications, user chip, semester
│   │   ├── ui/
│   │   │   ├── KpiCard.tsx
│   │   │   ├── PageHeader.tsx     # Vertical #6D28D9 bar + title + subtitle
│   │   │   ├── QuickActionsBar.tsx
│   │   │   ├── DataTable.tsx      # Search, filter dropdowns, sort, pagination
│   │   │   ├── StatusBadge.tsx
│   │   │   ├── StateBoundary.tsx  # LoadingState, EmptyState, ErrorState, PermissionDenied
│   │   │   └── ConfirmModal.tsx
│   │   └── charts/
│   │       ├── DonutChartCard.tsx
│   │       ├── BarChartCard.tsx
│   │       └── AreaChartCard.tsx
│   ├── routes/
│   │   ├── ProtectedRoute.tsx     # Redirects unauthenticated users to /login
│   │   └── RoleGuard.tsx          # UX guard only; backend enforces real RBAC
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── student/               # 21 documented Student screens (phased)
│   │   └── admin/                 # 12 documented Admin screens (phased)
│   └── test/
│       └── setup.ts               # Vitest + React Testing Library setup
```

---

## 4. Dependencies

### Runtime Dependencies (Minimal)
- `react`, `react-dom`
- `react-router-dom`
- `axios`
- `lucide-react`
- `recharts` *(added when chart cards are wired in Phase A5.2/B)*

### Dev Dependencies
- `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`
- `tailwindcss`, `@tailwindcss/vite` (or `postcss` + `autoprefixer`)
- `eslint`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`

*(No UI-kit bloat like MUI/Chakra, no Redux, and no paid SDKs.)*

---

## 5. Design Tokens & Reusable Components (Preserving Figma Identity)

- **Colors:**
  - Sidebar gradient: `#0F0A2E` → `#1E1047`
  - Page canvas: `#F8F7FC` | Card/header surface: `#FFFFFF` | Subtle border: `#E2E8F0`
  - Primary purple: `#6D28D9` (hover `#5B21B6`) | Secondary purple: `#7C3AED` | Lavender tint: `#F3E8FF` / `#F5F3FF`
  - Typography: `#0F172A` (primary), `#64748B` (secondary)
  - Semantic status: Success `#15803D`/`#DCFCE7`, Warning `#B45309`/`#FEF3C7`, Danger `#B91C1C`/`#FEE2E2`, Info `#1D4ED8`/`#DBEAFE`
- **Branding & Layout Lock:** Ganpat University crest + PlacementReady logo in sidebar; fixed `256px` desktop sidebar (`w-64`), `64px` top header (`h-16`), `Ctrl K` search bar, notification bell, user chip, and vertical `#6D28D9` page-title bar.
- **Compliance Disclosures (v2.4):**
  - Gap report / `My Skills`: Show **Assessment Coverage** separately, label unassessed skills **"Not yet assessed"**, and state the score is guidance only.
  - Education Loan Planner (Phase F): State results are **estimates only, not financial advice**.

---

## 6. Student Portal Implementation Roadmap (All 21 Screens)

| Screen | Figma ID | Phase | Implementation Scope |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `1:62` | **A5.2 (Shell) → B (Live)** | Readiness KPIs, To-Do, Events, Quick Actions |
| **Assessments** | `1:18` | **B (MVP Core)** | Topic MCQ assessments, timer, submission, feedback |
| **My Skills** | `1:20` | **B (MVP Core)** | Skill inventory, self-ratings, Verified Match Score & Coverage |
| **Learning Roadmap** | `1:22` | **B (MVP Core)** | Weight-prioritized gaps, curated resources, progress tracking |
| **My Profile** | `1:4` | **B (MVP Core)** | Target role (BA/DA/PC), academics, skills, projects, courses |
| **Settings** | `1:6` | **A5.2 / B (MVP)** | Account, password/session actions, privacy/consent preferences |
| **Opportunities** | `1:24` | **F (Phase 2)** | Campus drives, internships, jobs directory |
| **Opportunity Details** | `1:57` | **F (Phase 2)** | Role details, eligibility, apply/save |
| **Resume Builder & ATS Scanner** | `1:59` | **F (Phase 2)** | Resume upload + ATS-style JD compatibility check |
| **AI Mock Interviews / Setup / Live / Feedback** | `1:27, 1:29, 1:31, 1:34` | **F (Phase 2)** | Rubric-based interview practice (deferred; no fake AI) |
| **Coding Practice & Interview Resources** | `1:35, 1:37` | **F (Phase 2)** | Practice problems & prep guides |
| **AI Assistant** | `1:2` | **F (Phase 2)** | Grounded study/career assistant (schema-validated, fallback) |
| **My Courses / Course Player / Certificates / Alumni** | `1:49, 1:51, 1:53, 1:41` | **F (Phase 3)** | Expanded learning hub & alumni insights |
| **Higher Studies & Education Loans** | `1:8` | **F (Optional)** | Post-core EMI estimator with disclaimer |

---

## 7. Admin Portal Implementation Roadmap (All 12 Screens)

*All `/admin/*` routes require `role === "admin"` on both frontend guard and FastAPI `require_role("admin")`.*

| Screen | Figma ID | Phase | Implementation Scope |
| :--- | :--- | :--- | :--- |
| **Admin Dashboard** | `1:64` | **A5.2 (Shell) → C (Live)** | Institution KPIs, Readiness donut, Dept bar chart, Quick Actions |
| **Student Management** | `1:39` | **C (MVP Supporting)** | Student directory, filters, bulk import, status management |
| **Assessment Management** | `1:43` | **C (MVP Supporting)** | Question bank, MCQ review/publish, attempt monitoring |
| **Skill Analytics & Gap Management** | `1:45` | **B / C (MVP Core)** | JD skill extraction review, role-wise demand, anonymized cohort gaps |
| **Placement Management** | `1:47` *(clipped)* | **C (JD Upload) → F (Drives)** | MVP: ~90 JD upload & review; Phase 2: full drive funnel |
| **Learning & Content Management** | `1:55` | **C (MVP Supporting)** | Resource catalogue & learning-plan assignment |
| **Reports & Analytics** | `1:15` | **C (MVP Supporting)** | Anonymized cohort reports & permission-checked exports |
| **Settings – General / User & Roles / Dept & Programs / System Logs** | `1:14, 1:13, 1:12, 1:16` | **C (MVP Supporting)** | Platform config, RBAC user management, audit log explorer |
| **Settings – Integrations** | `1:11` | **F (Phase 3)** | External LMS/workspace sync (after API & privacy review) |

---

## 8. Authentication & API Integration Architecture

1. **Public Auth Pages (Missing in Figma — Built to Match Identity):**
   - `/login`: Email + password form calling `POST /api/v1/auth/login`. Redirects `student` → `/student/dashboard` and `admin` → `/admin/dashboard`. Displays generic error messages on `401`.
   - `/register`: Student-only registration (`full_name`, `email`, `password`) calling `POST /api/v1/auth/register`. **No role selector or public Admin registration.**
2. **Token Lifecycle & Storage:**
   - Keep `access_token` (`15m`) in memory (`AuthContext` + Axios request header) and `refresh_token` (`7d`) in `sessionStorage` (or `localStorage` if cross-tab persistence is desired; never expose in URLs or logs).
   - On `401`, Axios queues concurrent requests and performs a single `POST /api/v1/auth/refresh` rotation call; if refresh fails, clears auth state and redirects to `/login`.
   - On `Logout` / `Logout All`, calls `POST /api/v1/auth/logout` or `/logout-all` and clears client state immediately.
3. **API Proxy / CORS:** Configure Vite `/api` proxy to `http://127.0.0.1:8000` for local development (or configure FastAPI `CORSMiddleware` in Phase A5.2 with explicit `ALLOWED_ORIGINS`).

---

## 9. State Management, Responsiveness, Testing & Accessibility

- **State Management:** React Context (`AuthContext`) for global auth/user state + local component/custom-hook state (`useAsyncData`) for page data with explicit `loading | empty | error | permission-denied | success` states. No Redux needed.
- **Responsive Design:** Desktop-first (`>=1280px` fixed sidebar + 2–3 column grids), tablet (`768px–1279px` collapsible sidebar + 2-col KPIs), mobile (`<768px` slide-over drawer sidebar, 1-col stacked cards, horizontal-scroll tables).
- **Testing (`Vitest` + React Testing Library) & Accessibility:**
  - Unit/component tests for Login/Register validation, `ProtectedRoute`/`RoleGuard`, Axios `401` refresh & logout behavior, `StateBoundary` states, and `DataTable` filtering.
  - WCAG AA contrast, keyboard navigation (`Tab`, `Escape` for modals, `Ctrl+K` search), semantic `<main>`/`<nav>`/`<table>` landmarks, and visible focus rings (`focus-visible:ring-2 focus-visible:ring-purple-600`).

---

## 10. Technical Risks & Phase-by-Phase Sequence

### Key Technical Risks
1. **Figma Rasterized Assets:** Figma frames are flattened PNGs, so exact pixel measurements/SVGs must be implemented cleanly in Tailwind + Lucide icons.
2. **17 Unexported Phase 2/3 Screens & Clipped `1:47`:** Deferred to Phase F (or designed cleanly using the 16 exported templates for MVP Placement Management).
3. **CORS / Live PostgreSQL Gap:** Vite → FastAPI calls require Vite proxy or `CORSMiddleware`, and full E2E login requires creating `placementready_dev` + running `alembic upgrade head`.
4. **Scope Creep:** Building Phase 2/3 UI screens with fake data before Phase B core intelligence is prohibited by `PROJECT_RULES.md`.

### Implementation Sequence
1. **Phase A5.2 — Frontend Foundation:** Scaffold `frontend/` (Vite + React + TS + Tailwind + Router + Axios + Lucide + Vitest), design tokens, `PortalLayout`, `StateBoundary`, `LoginPage`, `RegisterPage`, placeholder Student/Admin Dashboard shells, and Vitest auth/routing tests.
2. **Phase B — Core Intelligence MVP:** Student Profile & Target Role, ~90 JD ingestion & skill taxonomy, Topic Assessments, Skill-Gap Report & Coverage, Learning Roadmap.
3. **Phase C — Admin Operations:** Student Management, Assessment Management, Skill Analytics, Learning Resource assignment, Reports & Audit Logs.
4. **Phase D–F:** Pilot (15–30 students) → Production Hardening → Phase 2/3 & Optional Loan Planner.

### Phase A5.2 Acceptance Criteria
- `npm run build`, `npm run lint`, and `npx vitest run` pass with zero errors.
- Student can register/login, view `/student/dashboard`, and is blocked from `/admin/*`.
- Admin (provisioned via CLI) can login, view `/admin/dashboard`, and logout revokes the session.
- Loading, empty, error, and `403` states render cleanly across desktop and mobile viewports.
