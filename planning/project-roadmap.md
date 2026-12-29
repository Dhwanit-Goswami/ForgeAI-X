# Project Roadmap — PlacementReady (v2.3 & v2.4)

Aligned strictly to the **Phases A–F Delivery & Production Rollout** structure in `PlacementReady_Project_Description_v2.4_Production_Ready.pdf` (Section 5, Page 13) and the **16-Week Action Plan** in v2.3 (Section 11, Page 7).

---

## Delivery Phases (A–F)

| Phase | Name | Build & Verify Scope | Exit Condition |
| :--- | :--- | :--- | :--- |
| **Phase A** | **Foundation** | **A1:** Repo hygiene, `.gitignore`, spec alignment.<br>**A1.1:** v2.3/v2.4 integration.<br>**A2+:** Environment config, PostgreSQL + Alembic migrations, auth, roles/permissions, logging, error handling, CI checks. | A student and admin can securely sign in; protected API tests prove isolation; clean environment setup is documented. |
| **Phase B** | **Core Intelligence MVP** | Student profile; 3 target roles (BA, DA, PC); curated JD dataset (~90 JDs); controlled skill taxonomy; extraction review; demand analysis; reviewed topic assessments; explainable gap report & coverage; prioritized roadmap. | A complete student journey works end-to-end using versioned, traceable data and reviewed assessment evidence. |
| **Phase C** | **Admin Operations** | Student management; assessment/question management; learning-resource assignment; basic anonymized cohort reporting; audit events. | Authorized staff can operate the MVP without direct database edits; exports and permissions are tested. |
| **Phase D** | **Pilot** | Pilot with 15–30 students and 2–3 placement staff; collect usability feedback; manually review extraction and recommendation quality; pre/post study evaluation. | Pilot findings, defects, dataset limitations, and measured success metrics are documented; critical issues are closed. |
| **Phase E** | **Production Hardening** | Staging environment; load checks (p95 < 500 ms target); monitoring; daily backups; restore drill; security review; DPDP privacy review; deployment/rollback runbook. | Release gates pass and an owner is assigned for incidents, data requests, and operational maintenance. |
| **Phase F** | **Expansion** | Phase 2 career workflows (Opportunities, Applications, Resume/ATS compatibility check, AI Mock Interview), then Phase 3 learning/institutional expansion & optional Education Loan Planner (only after core is stable). | Each module has user validation, acceptance criteria, support ownership, and measurable value before release. |

---

## MVP Prioritization Rule (v2.3 & v2.4)
Do not allow secondary features to delay the core loop:  
`target role → student profile → job-demand analysis → assessment evidence → explainable skill-gap report → prioritized learning roadmap`.  
If delivery slips, retain the complete student workflow and simplify secondary admin reporting rather than removing the core student experience.
