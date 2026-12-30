# System Architecture — PlacementReady (v2.3 & v2.4)

**Specification Hierarchy:**
- **v2.3 (`docs/reference/PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf`, Pages 1–8):** Portal structure, UI/UX, workflows, conceptual data entities, and match-score formula.
- **v2.4 (Pages 9–15):** Production architecture, security, background processing, observability, testing, and release controls.

---

## 1. High-Level Architecture

```text
[ Users: Student | Admin ]
           │
           ▼
[ React Frontend (Vite + Tailwind CSS + Recharts) ]
  - Separate Student & Admin portals (Purple-and-White + Ganpat University branding)
  - Reusable components, typed API contracts, layout lock rules
           │  HTTPS / REST JSON (/api/v1/*)
           ▼
[ FastAPI Backend (Pydantic + Auth/RBAC + Service Layer + Rate Limits) ]
      │                     │                        │
      ▼                     ▼                        ▼
[ Background Jobs ]   [ Deterministic Analysis ]   [ Data Access Layer ]
(JD/Resume parsing,   (Python, Pandas, NumPy;      (SQLAlchemy 2.x + Alembic)
 bulk imports,         strictly separated from             │
 reports; idempotent)  AI-generated text)                  ▼
                                                   [ PostgreSQL ]
                                                   (Constraints, indexes,
                                                    audit logs, daily backups)
```

---

## 2. Layer-by-Layer Architecture & v2.4 Engineering Controls

### 2.1 React Frontend
- **Stack:** React, Vite, JavaScript/JSX, Tailwind CSS, React Router, Axios, Lucide React, Recharts.
- **Design System & Layout Lock (v2.3 Section 5):** Purple-and-white institutional interface with **Ganpat University + PlacementReady** branding in the fixed dark navy/purple sidebar; separate Student and Admin portal shells; fixed header height, margins, title placement, and card grids across sibling pages.
- **Controls (v2.4 Section 2):** Reusable components and typed API contracts; centralized Axios client & error handling; route guards for usability only (**never** treated as authorization); explicit **loading, empty, validation, error, permission-denied, and success** states; no secrets in frontend code.

### 2.2 FastAPI Backend
- **Stack:** Python, FastAPI, Pydantic.
- **Controls (v2.4 Section 2):** Versioned REST endpoints (`/api/v1/*`); Pydantic request/response validation; dedicated service layer for business rules; consistent error responses; request size limits; server-side auth & RBAC dependencies (**deny by default**); rate limiting on sensitive endpoints (login, recovery); structured logging.

### 2.3 Authentication, Session Lifecycle & Data Isolation (Phase A4)
- **Passwords & Tokens:** Passwords hashed with **Argon2id** (`argon2-cffi`, constant-time verification). Short-lived JWT access tokens (`PyJWT`, explicit `HS256`/`HS384`/`HS512`, `15 min` default) paired with cryptographically random refresh tokens stored as SHA-256 hashes in `auth_sessions`.
- **Rotation & Logout:** Refresh tokens rotate on use; reuse of a previously rotated token revokes all active sessions for that user. `logout` / `logout-all` and account deactivation revoke refresh sessions immediately (stateless access tokens remain valid at most until `exp`, default 15 minutes).
- **Admin Provisioning:** Initial admin accounts are provisioned exclusively via the trusted CLI (`python -m app.cli.create_admin`) with hidden password input—no public admin registration endpoint exists.
- **Student Data Isolation:** Server-side dependencies (`get_current_user`, `require_active_user`, `require_role`) enforce deny-by-default RBAC (`401` unauthenticated, `403` inactive/unauthorized). Students access only their own records; cross-student access and unauthorized admin actions are verified with negative tests.
- **Least-Privilege Admin & Cohort Privacy:** Admin access is permission-based; cohort reporting uses aggregated or anonymized insights wherever individual identity is not required.

### 2.4 PostgreSQL & SQLAlchemy 2.x
- **Controls (v2.4 Section 2):** Constraints and foreign keys; explicit indexes based on measured query patterns; pagination; connection pooling; transactions for multi-step updates; `created_at`/`updated_at` and audit fields; reversible/safe Alembic migrations (never apply destructive production migrations without backup and review).
- **Backups & Restore Testing:** Daily automated backups at minimum for early production, defined RPO/RTO, and verified restore drills into a clean environment.

### 2.5 File Storage & Secure File Uploads
- **Controls (v2.4 Section 1 & 2):** Store uploaded resumes and learning files in private object/file storage **outside the public web root**; store metadata and access controls in PostgreSQL.
- **Upload Validation:** Allow-list file types, validate MIME types and file signatures, enforce size limits, rename stored files, scan where infrastructure permits, and authorize every download via short-lived signed links or authenticated download endpoints.

### 2.6 Background Processing
- **Controls (v2.4 Section 2):** Move slow JD parsing, resume parsing, bulk imports, and report generation out of HTTP request-response paths into background jobs; track `queued` / `running` / `succeeded` / `failed` states; ensure retries are safe and idempotent.

### 2.7 Deterministic Analysis vs. AI-Generated Text
- **Controls (v2.4 Section 2 & 7):** Keep deterministic calculations (skill normalization, demand percentages, weighted match score, assessment scoring, eligibility, KPI calculations) strictly separate from AI-generated text (e.g., future AI Assistant / AI Mock Interview).
- **AI Grounding:** Validate AI outputs against schemas, log model/provider/version and prompt-template version, avoid sending unnecessary personal data to external providers, and provide safe deterministic fallbacks when AI is unavailable.

### 2.8 Observability, Audit Logging & Privacy (DPDP Act 2023)
- **Structured Logging & Redaction:** Use structured logs, health/uptime checks, and latency/failure metrics; **redact passwords, tokens, resume contents, and sensitive personal data** from all logs.
- **Audit Trail:** Record sensitive actions (role changes, data exports, bulk updates, assessment/content publishing, application-stage transitions).
- **Privacy (DPDP Act 2023):** Map data purposes, collect minimum required data, record informed consent, and support correction, export, and deletion workflows.

---

## 3. Core Workflows & Skill-Gap Formula (v2.3 Section 6 & 8)

### 3.1 Job Intelligence & Human Review
- Curated dataset of ~90 job descriptions (~30 per initial role: Business Analyst, Data Analyst, Project Coordinator) retaining `source`, collection `date`, role, industry, and experience level.
- Controlled skill taxonomy and synonym map with extraction provenance; uncertain matches routed for **human review**; precision and recall measured separately against a manually tagged test set (target ≥ 85%).

### 3.2 Skill-Gap Engine
- **Skill Weight ($W$):** Share of the role's collected job descriptions requesting the skill.
- **Verified Match Score:**
  $$\text{Verified match score} = \frac{\sum(\text{skill weight} \times \text{test score})}{\sum(\text{all role skill weights})} \times 100$$
- **Assessment Coverage:** Proportion of total role-skill weight represented by completed assessments.
- **Transparency Rules:** Untested skills contribute `0` to the verified score and must be labelled **"not yet assessed"** (never described as skills the student lacks). The score is **guidance only** and must never be presented as a prediction of hiring or placement.

### 3.3 Testing & Release Gates (v2.4 Section 4)
- Required test layers: **Unit**, **API Integration**, **Security** (cross-student isolation, unauthorized admin, unguessable file URLs, log redaction), **End-to-End**, **Performance** (p95 < 500 ms target for ordinary reads), **Recovery** (backup restore verification), and **Usability/Accessibility**.
- **Release Gate:** Do not release to real student data until all critical authorization tests pass, backup restoration is demonstrated, core E2E journeys pass, known high-severity defects are resolved, and institutional privacy/data-handling review is complete.
