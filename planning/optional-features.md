# Optional & Future Features — PlacementReady (v2.2)

---

## 1. Optional Feature: Education Loan Planner (Phase 11 — Low Priority)

**Scheduling Rule:**  
Introduced in `PlacementReady_Project_Description_v2.2.pdf` (Page 3) as **OPTIONAL / LOW PRIORITY**. It must **NOT** be implemented until all core Student and Admin features are complete and functional, and must never delay the core product.

### Required Inputs
1. Principal loan amount ($P$)
2. Annual interest rate (%)
3. Number of monthly instalments ($n$)
4. Expected monthly salary (editable by the student)

### Calculation Specification
- **Monthly interest rate:**
  $$r = \frac{\text{Annual interest rate}}{1200}$$
- **Standard EMI ($r > 0$):**
  $$\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$
- **Zero-interest loan ($r = 0$):**
  $$\text{EMI} = \frac{P}{n}$$
- **Additional Outputs:**
  - $\text{Total repayment} = \text{EMI} \times n$
  - $\text{Total interest} = \text{Total repayment} - P$
  - $\text{EMI as \% of expected monthly salary} = \frac{\text{EMI}}{\text{Expected monthly salary}} \times 100$

### Reference Check (v2.2 Page 3)
- *Hypothetical example:* $P = \text{Rs } 5,00,000$, Annual rate $= 10\%$, $n = 60$ months → EMI $\approx \text{Rs } 10,624$, Total repayment $\approx \text{Rs } 6,37,411$. (Does not include interest during the study period.)

### Mandatory Disclaimer
- UI and documentation must clearly state that **results are estimates only and do not constitute financial advice**.

---

## 2. Future Enhancements (Post-MVP, Out of Current Scope)
Per v2.2 Section 10:
- Additional job roles beyond Business Analyst, Data Analyst, and Project Coordinator
- Resume-to-job matching
- Scheduled job-data updates (where permitted by site terms of use)
- Expanded assessment formats beyond short MCQs
- Expanded learning recommendations
- Mobile application
