# Feature Backlog — PlacementReady (v2.2)

---

## 1. Priority Classification

### CRITICAL (Core MVP)
| ID | Feature | Portal / Layer | Dependencies |
| :--- | :--- | :--- | :--- |
| **BL-C1** | Authentication & RBAC (salted hash, student/admin roles) | Auth / DB | Phase 1 foundation, PostgreSQL |
| **BL-C2** | Student profiles (target role, self-rated skills, projects, courses) | Student Portal | BL-C1, `roles` & `skills` tables |
| **BL-C3** | Job description intelligence (~90 JDs, 30/role, source/date, normalization, weights) | Data / Backend | `roles`, `skills`, `job_descriptions`, `job_skills` |
| **BL-C4** | Topic-based skill assessments (reviewed MCQs, 0–1 score, explanations) | Student + Admin | BL-C1, `skills`, `questions`, `assessment_results` |
| **BL-C5** | Skill-gap calculation engine (Match Score, Coverage, untested-skill caveat) | Analysis / Backend | BL-C2, BL-C3, BL-C4 |
| **BL-C6** | Personalized learning roadmap & progress tracking | Student Portal | BL-C5 |

### HIGH (Institutional & Management)
| ID | Feature | Portal / Layer | Dependencies |
| :--- | :--- | :--- | :--- |
| **BL-H1** | Job data management & manual skill extraction review | Admin Portal | BL-C1, BL-C3 |
| **BL-H2** | Admin dashboard & role-wise skill demand analytics | Admin Portal | BL-C1, BL-C3, Recharts |
| **BL-H3** | Anonymized student cohort analytics (common gaps, no PII) | Admin Portal | BL-C1, BL-C5, BL-H2 |
| **BL-H4** | Assessment question management & pre-publish review | Admin Portal | BL-C1, BL-C4 |

### OPTIONAL (Post-Core Only)
| ID | Feature | Portal / Layer | Dependencies |
| :--- | :--- | :--- | :--- |
| **BL-O1** | **Education Loan Planner** (EMI, total repayment, total interest, zero-interest handling, % of editable salary, estimates-only disclaimer) | Student Portal | **All CRITICAL & HIGH core features functional** (Phase 11) |

### LOW PRIORITY / FUTURE (Out of MVP Scope)
| ID | Feature | Notes (v2.2 Section 10) | Dependencies |
| :--- | :--- | :--- | :--- |
| **BL-F1** | Additional job roles | Beyond Business Analyst, Data Analyst, Project Coordinator | Core MVP stable |
| **BL-F2** | Resume-to-job matching | Automated resume parsing & matching | Core MVP stable |
| **BL-F3** | Mobile application | Native or cross-platform mobile client | Core API stable |
| **BL-F4** | Expanded assessment formats | Coding/case-study tasks beyond short MCQs | BL-C4 |
| **BL-F5** | Scheduled job-data updates & expanded learning recommendations | Automated ingestion where permitted by site ToU | BL-C3, BL-C6 |

---

## 2. Dependency Chain Summary
1. `BL-C1 (Auth & DB)` → enables all Student & Admin features.
2. `BL-C3 (Job Intelligence)` → provides skill weights $W$, required by `BL-C5 (Skill-Gap Engine)` and `BL-H2 (Demand Analytics)`.
3. `BL-C2 (Student Profile)` + `BL-C4 (Assessments)` → provide student skill evidence, required by `BL-C5 (Skill-Gap Engine)`.
4. `BL-C5 (Skill-Gap Engine)` → powers `BL-C6 (Learning Roadmap)` and `BL-H3 (Cohort Analytics)`.
5. `BL-C1..C6` + `BL-H1..H4` functional → prerequisite before starting `BL-O1 (Education Loan Planner)`.
