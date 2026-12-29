# Testing Strategy — PlacementReady (v2.2)

*Note: Phase 0 test plan only. No test suites or code are implemented in this phase.*

---

## 1. Automated Testing Stack
- **Backend:** `pytest` (unit + FastAPI `TestClient` integration tests)
- **Frontend:** `vitest` (component, state, and UI rendering tests)

---

## 2. Critical Test Scenarios by Layer

### 2.1 Backend Unit & Integration Tests (`pytest`)
- **Skill-Gap Engine:**
  - Verify skill weight formula: $W = \text{JD count requesting skill} / \text{total role JDs}$.
  - Verify Verified Match Score formula: $\sum(W \times \text{score}) / \sum W \times 100$.
  - Verify Assessment Coverage formula: $\sum W_{\text{tested}} / \sum W \times 100$.
  - Reproduce v2.2 illustrative Data Analyst example ($37\%$ match, $46\%$ coverage, SQL ranked #1).
  - Verify untested skills add `0` to numerator without being labeled as failed/lacking knowledge.
- **Authentication & RBAC:**
  - Verify passwords are stored as salted hashes (never plain text).
  - Verify students cannot access other students' records or admin routes (`403 Forbidden`).
  - Verify admin cohort analytics return anonymized aggregates without student PII.
- **Optional Education Loan Planner (Phase 11):**
  - Reproduce v2.2 hypothetical example (Rs 5,00,000, 10% p.a., 60 months → EMI ~Rs 10,624, total repayment ~Rs 6,37,411).
  - Verify zero-interest loan ($r = 0$) returns $P / n$ without division-by-zero errors.

### 2.2 Frontend Tests (`vitest`)
- Verify purple-and-white UI states (loading, empty, error, success) and accessible contrast.
- Verify gap report renders both Verified Match Score and Assessment Coverage with the guidance-only disclaimer.
- Verify assessment UI displays explanations for incorrect answers.

---

## 3. Pilot Validation Metrics (v2.2 Section 12)
- Skill extraction recall ≥ 85% and precision ≥ 85% against a manually tagged sample.
- Pilot participation of 15–30 students.
- ≥ 70% perceived usefulness in post-report survey.
- +10 percentage points average improvement between pre-study and post-study assessments.
