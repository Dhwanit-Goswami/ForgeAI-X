# Development Phases & Gate Criteria — PlacementReady (Phases A–F)

Every phase follows the **Antigravity Implementation Instructions** (v2.4 Section 7) and requires explicit user approval before advancing.

---

## Phase A: Foundation
- **A1 (Complete):** Git repository initialization (`main`), `.gitignore` verification, secret scan, core rules, and purple-and-white UI alignment.
- **A1.1 (Current):** Integration of v2.3 Product Specification and v2.4 Production Readiness Addendum into repository docs.
- **A2+ (Next):** Backend (`venv`, FastAPI, Pydantic, SQLAlchemy 2.x, Alembic, Pytest) and Frontend (`Vite`, `React`, `Tailwind`, `Router`, `Axios`, `Lucide`, `Recharts`, `Vitest`) setup; PostgreSQL connection & initial migrations; authentication, RBAC, rate-limited login/recovery, structured logging (with redaction), error handling, and `/api/v1/health`.
- **Exit Gate:** Student and admin can securely sign in; protected API tests prove student-to-student isolation and admin-only enforcement; clean environment setup documented.

## Phase B: Core Intelligence MVP
- **Scope:** Student profile & 3 target roles; curated JD dataset (~90 JDs with source/date); controlled skill taxonomy & synonym map; human extraction review; deterministic demand & weighted match-score/coverage engine; reviewed topic MCQ assessments; explainable gap report ("not yet assessed" labelling); prioritized learning roadmap.
- **Exit Gate:** Complete student journey passes E2E tests using versioned, traceable data and reviewed assessment evidence.

## Phase C: Admin Operations
- **Scope:** Admin Portal modules for Student Management, Assessment/Question Bank Management, Learning-Resource Assignment, basic anonymized cohort reporting, and audit event logging for sensitive actions.
- **Exit Gate:** Authorized staff can operate the MVP without direct DB edits; exports respect permissions and are audited/tested.

## Phase D: Pilot
- **Scope:** Pilot with 15–30 students and 2–3 placement staff; measure extraction precision/recall (≥85% target), perceived usefulness (≥70% target), and pre/post score change; triage and close critical defects.
- **Exit Gate:** Pilot findings, defects, dataset limitations, and measured metrics documented; critical issues closed.

## Phase E: Production Hardening
- **Scope:** Staging environment, performance/load checks (p95 < 500 ms target for ordinary reads), background job verification, observability/monitoring, daily automated backups + proven restore drill, security & DPDP privacy review, deployment/rollback runbook.
- **Exit Gate:** All v2.4 Section 4 Release Gates pass and operational ownership is assigned.

## Phase F: Expansion
- **Scope:** Phase 2 career workflows (Opportunities, My Applications, Resume/ATS compatibility check, rubric-based AI Mock Interview), Phase 3 learning/institutional expansion (Learning Hub, Course Player, Certificates, Alumni Insights, Integrations), and Optional Education Loan Planner (estimates only, not financial advice).
- **Exit Gate:** Each module passes user validation, acceptance criteria, API/privacy review, and automated tests before release.
