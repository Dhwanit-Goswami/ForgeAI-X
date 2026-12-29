# Requirements Specification — PlacementReady

## Specification Hierarchy
- **v2.3 (`docs/reference/PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf`, Pages 1–8):** Primary source for product requirements, Student/Admin portal navigation and page specifications, purple-and-white UI/UX & layout lock rules, Ganpat University + PlacementReady branding, 7-step core user journey, conceptual data entities, match-score formula, and delivery scope (MVP Core, MVP Supporting, Phase 2, Phase 3, Optional).
- **v2.4 (`docs/reference/PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf`, Pages 9–15):** Authoritative source for production risk controls, architecture/engineering controls, feature-specific acceptance criteria, testing strategy, operational targets, and release gates.
- **v2.2 (`PlacementReady_Project_Description_v2.2.pdf`):** Earlier baseline preserved in root; superseded by v2.3/v2.4 where updated.

---

## 1. Initial Target Roles & Core User Journey (v2.3)
- **Initial Target Roles (MVP):** **Business Analyst**, **Data Analyst**, **Project Coordinator** (~90 job descriptions, ~30 per role, retaining source and collection date).
- **Core 7-Step User Journey:**
  1. **Choose:** Select a target role.
  2. **Profile:** Add skills, projects, courses, education, and experience.
  3. **Analyse:** Compare role requirements using a curated job-description dataset.
  4. **Validate:** Complete reviewed topic assessments to produce proficiency evidence.
  5. **Recommend:** Compare demand with demonstrated skills and prioritize gaps.
  6. **Improve:** Use learning resources and retake relevant assessments.
  7. **Monitor:** Show individual progress and anonymized cohort patterns to authorized staff.

---

## 2. Delivery Scope & Portal Structure (v2.3 Section 2–4 & 10)

### 2.1 MVP – Core & Supporting (Phases A–C)
- **Student Portal (MVP Core):** Dashboard, Assessments, My Skills, Learning Roadmap, My Profile & Settings, plus header utilities (global search, notification centre, student profile, semester context).
- **Admin Portal (MVP Core & Supporting):** Admin Dashboard, Student Management, Assessment Management, Skill Analytics & Gap Management, Placement Management (JD upload & review), Learning & Content Management (assigning resources/courses), Reports & Analytics (anonymized cohort insights), and Settings (General, User & Roles, Department & Programs, System Logs).
- **MVP Prioritization Rule:** Never let secondary features delay `target role → profile → job-demand analysis → assessment evidence → explainable skill-gap report → prioritized learning roadmap`.

### 2.2 Phase 2, Phase 3 & Optional Scope (Phase F)
- **Phase 2 – Career Workflows:** Opportunities & Opportunity Details, My Applications, Resume Builder & ATS Scanner (ATS-style compatibility check), AI Mock Interview (rubric-based), richer placement-drive management & notifications.
- **Phase 3 – Learning & Institutional Expansion:** Expanded Learning Hub, My Courses, Course Details & Learning Player, Certificates & Achievements, Alumni & Placement Insights, advanced analytics, Settings – Integrations.
- **Optional / Conditional:** Higher Studies & Education Loans EMI estimator (after core platform is stable; estimates only, not financial advice).

---

## 3. Feature-Specific Acceptance Criteria / Release Gates (v2.4 Section 3)
1. **Authentication & Roles:** Server-side auth/RBAC; direct API calls cannot bypass access; logout/revocation works; login & recovery are rate-limited.
2. **Student Profile:** Required fields validated; student-to-student isolation enforced; profile completeness calculated consistently; persists after refresh.
3. **JD Ingestion & Skill Demand:** Imported JDs validated; extraction results reviewable; every skill maps to controlled taxonomy; source/date retained; reproducible analysis per dataset version.
4. **Assessments:** Only published assessments available to eligible students; attempt rules enforced server-side; immutable/versioned submissions; reproducible scores and topic feedback.
5. **Skill-Gap Report:** Distinguishes demonstrated, self-reported, and unassessed ("not yet assessed") skills; shows demand weights, evidence, and assessment coverage; explains score; never claims to predict hiring.
6. **Learning Roadmap:** Every recommendation maps to a known skill gap and an available resource or clearly labelled learning action; progress updatable; no fabricated resources.
7. **Admin Management:** Bulk imports validate rows and return downloadable error summaries; permission-checked updates; destructive actions require confirmation; important actions audited.
8. **Reports & Exports:** Consistent filters and KPI definitions; exports respect UI permissions and are logged; sensitive fields excluded unless authorized.
9. **Notifications:** Preferences and consent respected; visible message status; idempotent retries; accurate deadlines and links.
10. **Responsive Experience:** Core student and admin journeys usable at desktop, tablet, and mobile widths with no clipped primary actions or inaccessible navigation.

---

## 4. Proposed Success Measures & Operational Targets (v2.3 Section 11.1 & v2.4 Section 6)
- **Skill Extraction:** ≥ 85% coverage (recall) and ≥ 85% correctness (precision) against a manually tagged sample (reported separately with sample size).
- **Pilot Participation:** 15–30 students + 2–3 placement staff.
- **Perceived Usefulness:** ≥ 70% rate the report useful (documented survey & response count).
- **Learning Change:** +10 percentage points evaluation hypothesis (pre/post comparable assessments).
- **Availability & Latency:** 99.5% monthly availability target; p95 < 500 ms for ordinary DB-backed reads under pilot load; long-running analysis via background jobs.
- **Security & Recovery:** Zero known critical/high auth or data-exposure defects at release; daily automated backups with proven restore drill.
