# PlacementReady — Project Rules & Development Standards

This document defines the mandatory engineering, security, UI/UX, workflow, and governance rules for **PlacementReady** based on `PlacementReady_Project_Description_v2.2.pdf`.

---

## 1. Source of Truth & Specification Hierarchy
- **v2.3 (`PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf`, Pages 1–8):** Primary source for product requirements, Student/Admin portal structure, purple-and-white UI/UX & layout lock rules, Ganpat University + PlacementReady branding, workflows, conceptual data entities, match-score formula, and MVP vs. Phase 2/3/Optional delivery scope.
- **v2.4 (`PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf`, Pages 9–15):** Authoritative source for mandatory engineering controls, production risk mitigations, feature-specific acceptance criteria, security, testing, and release gates.
- **v2.2 (`PlacementReady_Project_Description_v2.2.pdf`):** Earlier baseline preserved in root; superseded by v2.3/v2.4 where updated.
- **MVP Prioritization Rule (v2.3 / v2.4):** Build the evidence-based career-intelligence core first (`target role → student profile → job-demand analysis → assessment evidence → explainable skill-gap report → prioritized learning roadmap`). Do not allow secondary modules to delay the core journey.
- **Optional Education Loan Planner:** Strictly **OPTIONAL / CONDITIONAL** until the core platform is stable; EMI results must disclose assumptions and state they are estimates, not financial advice.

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

## 4. Security, Privacy & v2.4 Production Controls
- **Passwords & Session Lifecycle:** Store passwords strictly as proven salted hashes (never plain text); manage secure token/session lifecycle with protected refresh/logout flows and rate-limited login/recovery.
- **Authorization & Data Isolation:** Every protected backend endpoint and object must enforce server-side authorization (**deny by default**). Client-side role flags or hidden UI elements are never an authorization boundary. Enforce and test student-to-student isolation and least-privilege admin roles.
- **Secure File Uploads:** Allow-list file types, validate MIME and file signatures, enforce size limits, rename stored files, store outside the public web root, and authorize every download (short-lived signed links or authenticated download endpoints).
- **Secrets Management & Log Redaction:** Store credentials, tokens, and database URLs in `.env` / secrets manager; never commit secrets to Git. Redact passwords, tokens, resume contents, and sensitive personal data from all logs.
- **Deterministic Logic vs. AI:** Keep deterministic calculations (skill normalization, demand percentages, weighted match score, scoring, eligibility, KPIs) strictly separate from AI-generated text; validate AI outputs against schemas with safe fallbacks.
- **Audit Logging & Privacy (DPDP Act 2023):** Audit sensitive actions (role changes, exports, bulk updates, publishing, application-stage changes). Obtain informed consent, collect minimum required data, support correction/export/deletion workflows, and clearly state that match scores and ATS/loan outputs are guidance/estimates only.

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
- **Color System:** **Purple-and-white design system** (crisp white backgrounds, subtle lavender/neutral surfaces, dark navy/purple sidebar, dark slate typography, restrained purple/indigo accents; semantic status colors used sparingly).
- **Branding & Portal Separation:** **Ganpat University + PlacementReady** branding in the sidebar; separate **Student Portal** and **Admin Portal** shells with **layout lock rules** (fixed sidebar width, header height, margins, title placement, card grid, spacing, and typography across sibling pages).
- **Requirements:** Desktop-first responsive layouts (with tablet/mobile adaptations), accessible contrast (WCAG AA), clear **loading, empty, validation, error, permission-denied, and success** states, and functional Quick Actions.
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
