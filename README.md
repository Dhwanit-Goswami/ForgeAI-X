# PlacementReady

> **Choose your target job, see where you stand and know what to learn next.**

**PlacementReady** is a career intelligence and skill-gap analysis platform that helps students understand employer expectations, validate their skills through topic assessments, and decide what to learn next.

- **Specification Hierarchy:**
  - **v2.3 (Pages 1–8 of [PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf](./docs/reference/PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf)):** Primary product requirements, Student/Admin portal structure, purple-and-white UI/UX & layout lock rules, Ganpat University + PlacementReady branding, 7-step core user journey, conceptual data entities, match-score formula, and MVP vs. Phase 2/3/Optional delivery scope.
  - **v2.4 (Pages 9–15 of the same reference PDF):** Mandatory engineering controls, production risk register, feature-specific acceptance criteria, security, testing, and release gates.
  - **v2.2 ([PlacementReady_Project_Description_v2.2.pdf](./PlacementReady_Project_Description_v2.2.pdf)):** Earlier baseline preserved for reference; superseded by v2.3 where updated.
- **Area:** Education Technology (EdTech), Career Intelligence, and Data Analytics
- **Product Type:** Full-stack web application (Student Portal + Admin Portal)
- **Project Status:** **Phase A2 (Python Environment & FastAPI Backend Foundation)** — FastAPI skeleton and health endpoint verified; PostgreSQL, auth, and business modules not yet implemented.

---

## Problem Statement

Many students prepare for placements without a reliable picture of what employers expect or how their current capabilities compare. The following initial problem assumptions will be validated through student and placement-cell interviews:

1. **Unclear requirements:** Students may not know which skills matter most for a particular role.
2. **Unverified self-assessment:** Listing a skill does not establish actual proficiency.
3. **No learning priority:** Students have limited preparation time and need help deciding what to learn first.
4. **Limited institutional visibility:** Placement cells may lack an aggregated view of recurring skill gaps.

---

## Project Objectives

| Area | Objectives |
| :--- | :--- |
| **Business Analysis** | Interview students and placement staff, map the current preparation process, define requirements and user stories. |
| **Data Analysis** | Collect and clean job-description data (~90 JDs, 30 per role), normalize skill names, calculate role-wise demand using Python and SQL, and present findings visually. |
| **Project Management** | Plan work in sprints, maintain a backlog and risk log, and review progress against milestones (16-week plan with Week 9 fallback check). |
| **Technical** | Build the React portals, FastAPI services, PostgreSQL data layer, assessments, matching engine, and dashboards. |

---

## Target Users & Initial Roles

### Primary Users
- **Students:** Select a target role, build a skill profile, take topic-based assessments, review verified skill-gap reports, and follow a prioritized learning roadmap.
- **Administrators / Placement Cell:** Manage job descriptions, review extracted skills, analyze role-wise skill demand, manage reviewed assessment questions, and view anonymized student cohort analytics.

### Initial Target Roles (MVP Scope)
1. **Business Analyst**
2. **Data Analyst**
3. **Project Coordinator**

---

## Main Features

### Student Portal
1. Student registration and login
2. Target role selection
3. Student profile
4. Skills and self-assessment
5. Projects and courses
6. Topic-based skill assessments (short MCQs with explanations for incorrect answers)
7. Verified skill-gap report (explainable match score)
8. Assessment coverage indicator
9. Personalized learning roadmap
10. Learning progress tracking

### Admin Portal
1. Admin login and role-based authorization
2. Job description management
3. Job skill extraction review
4. Skill demand analytics
5. Assessment management
6. Anonymized student cohort analytics
7. Platform administration

### Optional Feature (Low Priority / Post-Core)
- **Education Loan Planner:** Estimates monthly EMI, total repayment, total interest, and EMI as a percentage of an editable expected monthly salary. *Built only after all core PlacementReady features are functional.*

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, JavaScript / JSX, Tailwind CSS, React Router DOM, Axios, Lucide React, Recharts |
| **Backend** | Python, FastAPI, Pydantic, SQLAlchemy 2.x, Alembic |
| **Database** | PostgreSQL |
| **Data Analysis** | Python, Pandas, NumPy |
| **Testing** | Pytest (backend), Vitest (frontend) |
| **Development** | Google Antigravity, Git, GitHub |

All development prioritizes free and open-source tools; no paid APIs or subscriptions are mandatory.

---

## Architecture Overview

PlacementReady uses a decoupled client-server architecture:
- **React Frontend** (`frontend/`): Serves the Student and Admin portals, interactive Recharts visualizations, and Purple-and-White enterprise SaaS UI (with Ganpat University + PlacementReady branding and layout lock rules).
- **FastAPI Backend** (`backend/`): Exposes versioned REST endpoints (`/api/v1/...`), enforces role-based access control, and orchestrates business rules.
- **Analysis Engine** (Python + Pandas + NumPy): Performs skill normalization, role-wise demand calculation, and verified skill-gap/coverage scoring.
- **PostgreSQL Database**: Stores users, roles, student profiles, skills, job descriptions, questions, and assessment results via SQLAlchemy 2.x and Alembic migrations.

---

## Documentation Index

- [Backend Setup & Run Guide](./backend/README.md) — Phase A2 FastAPI setup, PowerShell commands, and `pytest` instructions
- [PROJECT_RULES.md](./PROJECT_RULES.md) — Coding standards, security, UI/UX rules, Git workflow, and Antigravity phase protocol
- [System Architecture](./docs/architecture/system-architecture.md)
- [Requirements Specification](./docs/requirements/requirements-specification.md)
- [Database Design](./docs/database/database-design.md)
- [API Specification](./docs/api/api-specification.md)
- [UI/UX Guidelines](./docs/development/ui-ux-guidelines.md)
- [Environment & Git Guide](./docs/development/environment-and-git-guide.md)
- [Testing Strategy](./docs/testing/testing-strategy.md)
- [Project Roadmap](./planning/project-roadmap.md)
- [Feature Backlog](./planning/feature-backlog.md)
- [Risk Register](./planning/risk-register.md)
