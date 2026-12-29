# Project Roadmap — PlacementReady (v2.2)

This roadmap aligns the **12 engineering phases** (Phase 0 through Optional Phase 11) with the **16-Week Proposed Action Plan** in `PlacementReady_Project_Description_v2.2.pdf` (Section 11).

---

## 1. Engineering Phases Overview

| Phase | Title | v2.2 Timeline Alignment | Primary Outcome |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Initialization and preparation | Pre-Week 1 | Workspace structure, v2.2 docs, rules, backlog, risk log, env report |
| **Phase 1** | Environment and application foundation | Weeks 5–7 (start) | React + Vite + Tailwind skeleton, FastAPI app, PostgreSQL connection, `.env.example` |
| **Phase 2** | Authentication and database | Weeks 5–7 | SQLAlchemy 2.x models, Alembic migrations, salted auth, JWT/session RBAC |
| **Phase 3** | Frontend UI and portals | Weeks 3–4 & 5–7 | Purple-and-white SaaS UI, reusable components, Student & Admin portal shells |
| **Phase 4** | Job intelligence | Weeks 1–4 & 8–9 | ~90 JDs (30/role) ingested with source/date, skill normalization, admin review |
| **Phase 5** | Student profiles | Weeks 5–7 | Target role selection, self-rated skills, projects, courses |
| **Phase 6** | Assessment engine | Weeks 8–9 | Short reviewed MCQs, scoring (0–1), explanations for incorrect answers |
| **Phase 7** | Skill-gap engine | Weeks 8–9 | Skill weights $W$, Verified Match Score, Assessment Coverage, gap breakdown |
| **Phase 8** | Learning roadmap | Weeks 10–11 | Weight-prioritized gap recommendations, resources, progress tracking |
| **Phase 9** | Admin analytics | Weeks 10–11 | Role-wise demand charts, anonymized student cohort gap analytics |
| **Phase 10** | Testing and deployment | Weeks 12–16 | Pytest/Vitest suites, student pilot (15–30), pre/post study validation, deployment |
| **Optional Phase 11** | Education Loan Planner | Week 14 (only if core works) | Optional EMI & salary-share estimator (low priority, post-core only) |

---

## 2. Week 9 Fallback Rule (v2.2 Section 11)
- **Check Point:** End of Week 9 (after Skill-Gap Engine and Topic Assessments).
- **Fallback:** If the project is behind schedule at Week 9, **keep the full Student Portal** intact and **reduce the Admin Portal to one simple dashboard page**.
