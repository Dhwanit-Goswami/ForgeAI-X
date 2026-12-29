# System Architecture — PlacementReady (v2.2)

## 1. High-Level Architecture
PlacementReady follows a decoupled 4-layer architecture (v2.2 Section 7):

```text
[ Users: Student | Admin ]
           │
           ▼
[ React Frontend (Vite + Tailwind CSS + Recharts) ]
           │  HTTPS / REST JSON (/api/v1/*)
           ▼
[ FastAPI Backend (Pydantic + Auth/RBAC + Business Rules) ]
      │                               │
      ▼                               ▼
[ Analysis Layer ]            [ Data Access Layer ]
(Python, Pandas, NumPy)       (SQLAlchemy 2.x + Alembic)
                                      │
                                      ▼
                              [ PostgreSQL ]
```

---

## 2. Frontend Architecture
- **Framework:** React with Vite (JavaScript / JSX).
- **Routing:** `react-router-dom` separating public routes (`/login`, `/register`), Student Portal (`/student/*`), and Admin Portal (`/admin/*`) behind role-aware route guards.
- **Styling & Theme:** Tailwind CSS implementing the purple-and-white enterprise SaaS design system (white primary surfaces, slate typography, restrained purple accents, and clear loading/empty/error/success states).
- **API Client:** Centralized Axios instance with base URL configuration, auth token attachment, and uniform error handling.
- **Icons & Charts:** `lucide-react` for minimal UI icons; `recharts` for skill demand bar charts, match score/coverage visuals, and anonymized cohort analytics.

---

## 3. Backend Architecture
- **Framework:** FastAPI exposing versioned REST endpoints (`/api/v1/...`).
- **Validation:** Pydantic schemas for strict request validation and response serialization.
- **Service Separation:**
  - `auth` service: registration, login, salted password hashing, token issuance, RBAC dependency guards.
  - `jobs` service: JD ingestion, source/date tracking, skill extraction & normalization, admin review.
  - `assessments` service: topic MCQ delivery, scoring, answer explanations.
  - `gap_engine` service: weight calculation, verified match score, assessment coverage, roadmap ranking.
  - `analytics` service: role-wise demand and anonymized cohort aggregations.
- **Analysis Layer:** Python + Pandas + NumPy for normalizing ~90 job descriptions (30 per role), computing skill frequencies/weights, and running gap calculations.

---

## 4. PostgreSQL Architecture
- Managed via **SQLAlchemy 2.x** ORM models and **Alembic** migrations.
- Enforces referential integrity across users, roles, student profiles, skills, job descriptions, questions, and assessment results.
- Supports aggregated SQL queries for role-wise skill demand and anonymized cohort reporting without exposing student PII to admins.

---

## 5. Core Workflows

### 5.1 Authentication & Authorization
1. User registers or logs in via `/api/v1/auth/...`.
2. Password is verified against a salted hash (`password_hash`).
3. API issues session/JWT credentials containing `user_id` and `role` (`student` | `admin`).
4. Every protected endpoint enforces RBAC:
   - `student`: Can read/write only records matching their own `user_id`.
   - `admin`: Can manage JDs, skills, questions, and view anonymized cohort aggregates.

### 5.2 Student Portal Workflow
1. Register / Sign in → Select target role (*Business Analyst*, *Data Analyst*, or *Project Coordinator*).
2. Build student profile (self-rated skills, projects, courses, relevant experience).
3. Take short, reviewed topic-based MCQ assessments for selected skills; review explanations for incorrect answers.
4. View **Verified Skill-Gap Report** showing:
   - Matched skills vs. unverified/missing skills
   - **Verified Match Score** and **Assessment Coverage**
   - Explicit notice that untested skills are not proof of lack of knowledge, and the score is guidance only.
5. Follow the **Personalized Learning Roadmap** (ranked by highest skill weight among unverified/weak skills) and track learning progress; retake assessments post-study.

### 5.3 Admin Portal Workflow
1. Admin sign in with RBAC verification.
2. Upload/manage job descriptions (~30 per role, recording `source` and `date`, respecting site terms of use).
3. Review and validate extracted & normalized skills (`job_skills`).
4. Inspect role-wise skill demand analytics.
5. Manage and review assessment questions and explanations before publishing.
6. View anonymized student cohort analytics (common skill gaps across students, without exposing individual student identities).

### 5.4 Job Intelligence Workflow
1. **Collect:** ~90 real job descriptions (~30 per initial role) with `source` and collection `date`.
2. **Extract & Normalize:** Identify requested skills using a controlled skill taxonomy and Pandas/Python text processing.
3. **Validate:** Manual admin review of a tagged sample (target: ≥85% recall and ≥85% precision).
4. **Compute Weights:** Calculate role-wise skill frequency and weight `W`.

### 5.5 Skill-Gap Calculation Engine (Exact v2.2 Methodology)
- **Skill Weight:**
  $$W = \frac{\text{Number of job descriptions requesting the skill}}{\text{Total job descriptions for that role}}$$
- **Verified Match Score:**
  $$\text{Match Score} = \frac{\sum (W \times \text{Test Score})}{\sum W} \times 100$$
  *(Each tested skill receives a normalized test score from `0` to `1`. Untested skills contribute `0` to the numerator.)*
- **Assessment Coverage:**
  $$\text{Coverage} = \frac{\sum W_{\text{tested}}}{\sum W} \times 100$$
- **Interpretation Rules:**
  - Untested skills add nothing to the verified score, **but must not be represented as proof of lack of knowledge**.
  - The match score is a **guidance measure only** and does not predict placement, hiring, or selection.

**Illustrative v2.2 Example (Data Analyst, simplified 4-skill role):**
- Excel ($W = 0.70$, Test = $0.90$) → $0.630$
- SQL ($W = 0.80$, Not listed/untested) → $0$
- Power BI ($W = 0.60$, Not listed/untested) → $0$
- Python ($W = 0.50$, Test = $0.65$) → $0.325$
- Total $W = 2.60$, Weighted sum = $0.955$ → **Verified Match Score = 37%**, **Assessment Coverage = 46%** ($1.20 / 2.60$).
- **Roadmap Priority #1:** SQL (highest weight among unverified skills).

### 5.6 Learning Recommendation Workflow
1. Identify skills where the student is untested or scored below proficiency threshold.
2. Rank gap skills in descending order of role weight $W$.
3. Present curated learning resources per skill and allow students to mark progress and re-test.

---

## 6. Optional Education Loan Planner Architecture (Phase 11 — Post-Core)
- **Status:** Optional / Low Priority; implemented **only after** all core Student and Admin features are functional.
- **Architecture:** Lightweight client-side or stateless calculation module (with optional saved estimate) inside the Student Portal.
- **Inputs:** Principal loan amount ($P$), annual interest rate, number of monthly instalments ($n$), editable expected monthly salary.
- **Calculations:**
  - Monthly interest rate: $r = \frac{\text{Annual interest rate}}{1200}$
  - Standard EMI ($r > 0$): $\text{EMI} = \frac{P \cdot r \cdot (1+r)^n}{(1+r)^n - 1}$
  - Zero-interest case ($r = 0$): $\text{EMI} = \frac{P}{n}$
  - Total repayment: $\text{EMI} \times n$
  - Total interest: $\text{Total repayment} - P$
  - Salary ratio: $\frac{\text{EMI}}{\text{Expected monthly salary}} \times 100$
- **Disclaimer:** Results are estimates only (excluding study-period interest) and are **not financial advice**.
