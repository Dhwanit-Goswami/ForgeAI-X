# Risk Register — PlacementReady (v2.2)

Covers all required project, technical, data, security, and delivery risks from `PlacementReady_Project_Description_v2.2.pdf` (Section 13) and Phase 0 planning.

| ID | Risk | Category | Likelihood | Impact | Level | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **R-01** | **Project scope grows too large** | Scope | Medium | High | **High** | Strictly limit MVP to the 3 initial roles (BA, DA, PC); defer Education Loan Planner to Phase 11 and future enhancements out of MVP; enforce Week 9 fallback (keep full Student Portal, simplify Admin Portal to one dashboard page). |
| **R-02** | **Job data is narrow or outdated (Data quality)** | Data Quality | Medium | Medium | **Medium** | Collect ~90 real JDs (30 per role), record `source` and collection `date` for every JD, follow each site's terms of use, and transparently disclose dataset limitations. |
| **R-03** | **Skills extracted incorrectly** | Data / NLP | Medium | Medium | **Medium** | Use a controlled skill taxonomy with alias normalization and manually review a tagged sample (target: ≥ 85% recall and ≥ 85% precision). |
| **R-04** | **Student data privacy exposure** | Privacy | Low–Med | High | **High** | Collect only necessary data with informed consent; restrict student records to the owning student; anonymize all admin cohort analytics; follow DPDP Act 2023 requirements. |
| **R-05** | **Authentication & authorization vulnerabilities** | Security | Low–Med | High | **High** | Store passwords strictly as salted hashes; enforce RBAC on every FastAPI route; store secrets in `.env` (never in Git). |
| **R-06** | **Incorrect assessment questions or misleading answers** | Content Quality | Medium | Medium | **Medium** | Require manual admin review of all MCQ questions, correct answers, and incorrect-answer explanations before publishing. |
| **R-07** | **Free hosting limitations** | Infrastructure | Medium | Medium | **Medium** | Develop and test locally first; select hosting within free-tier CPU/RAM/DB limits; avoid promising uninterrupted 24/7 SLA during pilot. |
| **R-08** | **Development delays** | Schedule | Medium | High | **Medium–High** | Follow phased gates with 16-week sprint tracking (≥ 80% planned work per sprint); apply Week 9 fallback check early if behind schedule. |
| **R-09** | **Too few pilot participants** | Pilot / Adoption | Medium | High | **High** | Coordinate with the placement cell early and recruit 15–30 pilot students during the initial weeks. |
