# Requirements Specification — PlacementReady

## Specification Reference
- **v2.2 (`PlacementReady_Project_Description_v2.2.pdf`):** Governs original functional scope, target roles, Student/Admin portal features, skill-gap calculations, and optional Education Loan Planner *(present in workspace)*.
- **v2.4 (Production Readiness Addendum):** Governs production architecture, security, testing, implementation discipline, and release requirements *(not yet present in workspace — must be supplied manually; no v2.4 contents are invented here)*.

---

## 1. Initial Target Roles (MVP)
1. **Business Analyst**
2. **Data Analyst**
3. **Project Coordinator**

---

## 2. Functional Requirements

### 2.1 Student Portal
- **FR-S1:** Student registration and login with salted password hashing.
- **FR-S2:** Target role selection among the 3 initial roles.
- **FR-S3:** Student profile management (academic/experience details).
- **FR-S4:** Skills and self-assessment rating entry.
- **FR-S5:** Projects and courses tracking in student profile.
- **FR-S6:** Short topic-based MCQ skill assessments with explanations for incorrect answers.
- **FR-S7:** Verified skill-gap report displaying matched skills, missing/unverified skills, proficiency evidence, and explainable Verified Match Score.
- **FR-S8:** Assessment coverage percentage alongside match score so untested skills are clearly distinguished from low scores.
- **FR-S9:** Personalized learning roadmap prioritizing gaps by job-demand weight and suggesting learning resources.
- **FR-S10:** Learning progress tracking and post-study re-assessment.

### 2.2 Admin Portal
- **FR-A1:** Admin login and role-based authorization (`admin` role).
- **FR-A2:** Job description management (~90 JDs, 30 per role, with source and collection date).
- **FR-A3:** Job skill extraction review and manual validation against a controlled taxonomy.
- **FR-A4:** Role-wise skill demand analytics and cross-role comparison.
- **FR-A5:** Assessment management (create/review/approve MCQ questions and explanations before publishing).
- **FR-A6:** Anonymized student cohort analytics (common gaps across students without exposing PII).
- **FR-A7:** Platform administration (taxonomy, role, and dataset maintenance).

### 2.3 Optional Feature (Post-Core Only)
- **FR-O1:** Education Loan Planner calculating EMI, total repayment, total interest, zero-interest loan handling, and EMI as a percentage of editable expected monthly salary, with an explicit "estimates only, not financial advice" disclaimer.

---

## 3. Research & Evaluation Questions (v2.2 Section 9)
1. Which skills appear most often in the collected job descriptions for the three selected roles?
2. How different are students' self-ratings from their topic-test results?
3. Do students understand and find the gap report useful?
4. Do students' scores improve after studying the recommended topics?

---

## 4. Proposed Pilot Success Targets (v2.2 Section 12)
*To be reviewed with the project guide after initial interviews:*

| Measure | Method | Proposed Target |
| :--- | :--- | :--- |
| **Skills found (Recall)** | Compare automated extraction with a manually tagged sample | ≥ 85% of tagged skills found |
| **Wrong extractions (Precision)** | Check extracted skills against the same tagged sample | ≥ 85% of extracted skills correct |
| **Pilot participation** | Count students who complete profile and assessments | 15–30 students |
| **Perceived usefulness** | Short survey after students view their report | 70% rate it useful |
| **Learning change** | Compare similar pre-study and post-study test results | Average score increases by 10 percentage points |
| **Delivery** | Track planned work completed per sprint | ≥ 80% |

---

## 5. Privacy, Ethics & Non-Functional Requirements (v2.2 Section 14)
- Obtain informed consent and clearly explain how student data is used.
- Collect only information strictly required for PlacementReady's purpose.
- Restrict student-level records to authorized owners; show anonymized cohort insights to admins.
- Protect all credentials and secrets via environment variables; never commit to source control.
- Apply relevant Indian data-protection requirements, including the **Digital Personal Data Protection Act, 2023 (DPDP Act)**, as applicable.
- Follow each job site's terms of use and record source + collection date for every job description.
- Clearly state that the match score is guidance only and does not predict placement, hiring, or selection.
