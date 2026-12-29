# Development Phases & Gate Criteria — PlacementReady

Every phase follows the **9-step Antigravity Working Protocol** and requires **explicit user approval** before advancing to the next phase.

---

## Phase 0: Initialization and Preparation *(Current Phase)*
- **Scope:** Read v2.2 PDF, inspect environment & Git, create directory structure, `.gitignore`, `README.md`, `PROJECT_RULES.md`, architecture/DB/API/testing docs, roadmap, backlog, and risk register.
- **Exit Gate:** All Phase 0 docs verified; zero application source code generated; explicit user approval for Phase 1.

## Phase 1: Environment and Application Foundation
- **Scope:** Initialize `backend/` (Python venv, FastAPI, Pydantic, SQLAlchemy 2.x, Alembic, Pytest) and `frontend/` (Vite, React, Tailwind CSS, React Router DOM, Axios, Lucide, Recharts, Vitest); verify PostgreSQL connectivity and `/api/v1/health`.
- **Exit Gate:** Both servers boot locally and health check passes.

## Phase 2: Authentication and Database
- **Scope:** Implement v2.2 core SQLAlchemy models + initial Alembic migration; implement registration, login, salted password hashing, and RBAC (`student` vs `admin`).
- **Exit Gate:** Auth & RBAC unit/integration tests pass.

## Phase 3: Frontend UI and Portals
- **Scope:** Build purple-and-white SaaS design system, reusable UI primitives, navigation shells for Student Portal and Admin Portal, and login/register views.
- **Exit Gate:** Responsive Student & Admin portal shells and UI states verified with Vitest component tests.

## Phase 4: Job Intelligence
- **Scope:** Ingest ~90 job descriptions (~30 each for Business Analyst, Data Analyst, Project Coordinator) with `source` and `date`; implement Pandas/NumPy skill extraction, controlled taxonomy normalization, and Admin review workflow.
- **Exit Gate:** Extraction recall & precision validated against tagged sample (target ≥ 85%).

## Phase 5: Student Profiles
- **Scope:** Implement target role selection, student profile, self-rated skills, projects, and courses CRUD scoped to the logged-in student.
- **Exit Gate:** Student profile persistence and ownership checks pass.

## Phase 6: Assessment Engine
- **Scope:** Implement Admin question review/management and Student short topic-based MCQ assessments with explanations for incorrect answers and 0–1 score recording.
- **Exit Gate:** Assessment submission, scoring, and explanation rendering verified.

## Phase 7: Skill-Gap Engine
- **Scope:** Implement exact v2.2 weight ($W$), Verified Match Score, and Assessment Coverage calculations; display explainable report with untested-skill caveat and guidance-only disclaimer.
- **Exit Gate:** Formula tests match v2.2 illustrative example and edge cases.

## Phase 8: Learning Roadmap
- **Scope:** Rank unverified/weak skills by role weight $W$, attach suggested learning resources, and implement learning progress tracking.
- **Exit Gate:** Roadmap ordering and progress updates verified.

## Phase 9: Admin Analytics
- **Scope:** Build Admin role-wise skill demand charts and anonymized student cohort gap analytics (respecting Week 9 fallback if needed).
- **Exit Gate:** Cohort queries verified to exclude student PII.

## Phase 10: Testing and Deployment
- **Scope:** Complete end-to-end testing, execute student pilot (15–30 students: test, study, retest), measure pilot targets, and prepare free-tier deployment & final documentation.
- **Exit Gate:** Core platform tested, pilot feedback addressed, core features 100% functional.

## Optional Phase 11: Education Loan Planner *(Post-Core Only)*
- **Scope:** Build optional EMI, total repayment, total interest, zero-interest handling, and salary-share estimator with "estimates only, not financial advice" disclaimer.
- **Precondition:** Allowed **only after** Phases 1–10 core features are complete and approved.
