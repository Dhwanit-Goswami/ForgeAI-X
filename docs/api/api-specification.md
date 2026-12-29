# API Specification (Planned) — PlacementReady (v2.2)

*Note: Phase 0 design blueprint only. No FastAPI routes or schemas are implemented in this phase.*

All endpoints will be versioned under `/api/v1` and validated with Pydantic schemas.

---

## 1. Planned Endpoint Groups

| Domain | Base Path | Access | Purpose |
| :--- | :--- | :--- | :--- |
| **Health** | `/api/v1/health` | Public | Service & database connectivity check |
| **Auth** | `/api/v1/auth` | Public / Authenticated | Register, login, current user (`/me`), logout |
| **Roles** | `/api/v1/roles` | Authenticated | List initial target roles (BA, DA, PC) |
| **Student Profile** | `/api/v1/student/profile` | `student` (own) | Target role, self-rated skills, projects, courses |
| **Assessments** | `/api/v1/assessments` | `student` (own) | Fetch topic MCQs, submit answers, view score + explanations |
| **Skill-Gap & Roadmap** | `/api/v1/student/gap-report`, `/api/v1/student/roadmap` | `student` (own) | Verified match score, coverage %, prioritized gaps, progress tracking |
| **Admin Jobs & Skills** | `/api/v1/admin/jobs`, `/api/v1/admin/skills` | `admin` | Manage JDs, trigger/review skill extraction, normalize taxonomy |
| **Admin Questions** | `/api/v1/admin/questions` | `admin` | Create, review, approve MCQ questions & explanations |
| **Admin Analytics** | `/api/v1/admin/analytics` | `admin` | Role-wise skill demand & anonymized cohort gap insights |
| **Loan Planner (Optional)** | `/api/v1/student/loan-planner` (or client-side) | `student` | Phase 11 optional EMI & salary-share estimator |

---

## 2. Authorization & Error Conventions
- **RBAC:** Every route checks JWT/session identity and role (`student` vs `admin`). Students are strictly scoped to their own `user_id`.
- **Standard Errors:** Consistent JSON error format (`detail`, `code`) using standard HTTP status codes (`400`, `401`, `403`, `404`, `422`, `500`).
