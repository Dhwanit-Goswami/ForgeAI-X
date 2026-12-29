# PlacementReady — Project Rules & Development Standards

This document defines the mandatory engineering, security, UI/UX, workflow, and governance rules for **PlacementReady** based on `PlacementReady_Project_Description_v2.2.pdf`.

---

## 1. Source of Truth & Specification Governance
- **v2.2 (`PlacementReady_Project_Description_v2.2.pdf`):** Authoritative source for original functional scope, target roles (*Business Analyst*, *Data Analyst*, *Project Coordinator*), Student/Admin portal features, skill-gap formulas, and optional Education Loan Planner.
- **v2.4 (Production Readiness Addendum):** Authoritative source for production architecture, security, testing, implementation discipline, and release requirements. *(Note: The v2.4 PDF is not yet present in the workspace and must be supplied manually; do not invent its contents.)*
- **No Unauthorized Scope Expansion:** Do not add roles beyond the 3 initial target roles or build future enhancements during MVP phases.
- **Optional Education Loan Planner:** Strictly **OPTIONAL / LOW PRIORITY**. It must NOT be implemented until all core Student and Admin features are functional.

---

## 2. Core Engineering & Safety Rules (Mandatory)
1. **Never overwrite working code without justification:** Inspect existing files before editing; preserve working components.
2. **No destructive database operations without approval:** Never drop tables, reset databases, or rewrite existing migrations without explicit user approval.
3. **Backend authorization is mandatory:** Every protected FastAPI endpoint must enforce authentication and role-based access control (RBAC); never rely on frontend-only checks.
4. **All features require tests:** Every implemented feature must have corresponding `pytest` (backend) and/or `vitest` (frontend) tests.
5. **No hardcoded credentials:** Store all secrets, tokens, and database URLs in environment variables (`.env`); never commit secrets to Git.
6. **Small, reviewable implementation steps:** Implement changes incrementally within the authorized phase.
7. **Every phase requires acceptance criteria:** Verify all phase acceptance criteria before requesting sign-off.
8. **No fabricated test results or completion claims:** Report only observed command outputs, test results, and verified file states.

### Code Quality & Component Reuse
- Keep code **understandable, testable, and maintainable**; all generated code must be reviewed and verified.
- **Single Responsibility & Small Functions:** Keep functions and components focused with shallow nesting and early returns.
- **No Duplicated Logic:** Extract shared helpers, hooks, and UI primitives rather than duplicating logic across portals or endpoints.
- **Component Reuse:** Build reusable frontend primitives (cards, tables, badges, form controls, chart wrappers) in a shared components directory.

---

## 3. Naming Conventions
- **Python (Backend):** `snake_case` for files, functions, variables, and database columns; `PascalCase` for classes, SQLAlchemy models, and Pydantic schemas; `UPPER_SNAKE_CASE` for constants.
- **JavaScript / React (Frontend):** `PascalCase` for React components (`.jsx`), `camelCase` for utilities/hooks/variables, `kebab-case` or `PascalCase` consistently per directory.
- **Database Tables:** Lowercase `snake_case` plural nouns matching v2.2 (`users`, `roles`, `student_profiles`, `skills`, `student_skills`, `job_descriptions`, `job_skills`, `questions`, `assessment_results`).
- **API Routes:** Lowercase `kebab-case` under `/api/v1/` (e.g., `/api/v1/student-profiles`, `/api/v1/job-descriptions`).

---

## 4. Security & Privacy Standards
- **Passwords:** Always store as **salted hashes** (e.g., bcrypt/argon2); never store or log plain-text passwords.
- **Authorization:** Every protected endpoint must verify authentication and enforce **role-based access control (RBAC)**.
  - Students may access **only their own** profile, skills, assessments, and roadmap records.
  - Admins see **anonymized cohort data**; student-level PII must not be exposed in cohort analytics.
- **Secrets Management:** Store credentials, JWT secrets, and database URLs in `.env` environment variables; **never commit `.env` or secrets to Git**.
- **Privacy & Responsible Use (v2.2 Section 14):**
  - Obtain informed consent and explain how student data is used.
  - Collect only information required for the platform's stated purpose.
  - Follow applicable Indian data-protection requirements, including the **Digital Personal Data Protection Act, 2023 (DPDP Act)**.
  - Clearly disclose that the **Verified Match Score is guidance only** and does not predict placement, hiring, or selection.
  - Clearly disclose that the **Education Loan Planner** (when built) provides **estimates only, not financial advice**.

---

## 5. API & Database Standards
- **API Organization:** Versioned REST API (`/api/v1/...`), strict Pydantic v2 request/response schemas, consistent HTTP status codes, and structured error payloads.
- **Database Standards:**
  - PostgreSQL as the primary relational database.
  - SQLAlchemy 2.x declarative models and typed queries.
  - All schema changes managed via **Alembic migrations**; never alter production schemas manually.

---

## 6. UI/UX Design Rules
- **Direction:** Minimal, modern, professional enterprise SaaS appearance.
- **Color System:** **Purple-and-white design system** (crisp white backgrounds, neutral/soft-tinted surfaces, dark slate typography, restrained purple accents).
- **Portal Separation:** Separate Student and Admin portals sharing consistent typography, spacing, and reusable components.
- **Requirements:** Responsive layouts, accessible contrast (WCAG AA), clear loading/empty/error/success states.
- **Strict Prohibitions:** **No unnecessary visual complexity**, **no neon colors**, **no excessive gradients**, **no unnecessary animations**.

---

## 7. Testing Expectations
- **Backend (`pytest`):** Unit tests for skill-gap & coverage formulas, untested-skill handling, loan EMI & zero-interest edge cases, auth/RBAC enforcement, and API endpoint integration tests.
- **Frontend (`vitest`):** Component tests for forms, portal navigation, score/coverage rendering, and theme switching.
- **Pilot Validation Targets (v2.2 Section 12):** ≥85% automated skill extraction recall and precision against a manually tagged sample; 15–30 pilot students; ≥70% perceived usefulness; +10 percentage point average pre/post-study score improvement; ≥80% planned sprint delivery.

---

## 8. Git Workflow
- **Do not commit directly to `main`** once development begins; use feature/phase branches (e.g., `phase-1/foundation`, `feat/auth-rbac`).
- **Commit Messages:** Use clear, structured commits: `<type>(<scope>): <summary>` (e.g., `docs(phase-0): initialize workspace and architecture docs`).
- Never commit `node_modules/`, `venv/`, `__pycache__/`, `.env`, or test caches.

---

## 9. Antigravity Working Protocol (Mandatory for All Future Phases)
For every authorized development phase (Phase 1 through Phase 11):
1. **Inspect** existing code and workspace state.
2. **Understand** upstream and downstream dependencies.
3. **Prepare** a clear implementation plan.
4. **Implement** *only* the authorized phase (no scope creep).
5. **Run tests** (`pytest` / `vitest`) and verify behavior.
6. **Fix errors** and re-verify until passing.
7. **Review** all changed files against `PROJECT_RULES.md`.
8. **Update** relevant documentation.
9. **Provide** a detailed completion report.

**Gate Rule:** Do **not** proceed to the next phase without explicit user approval.
