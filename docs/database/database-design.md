# Database Design — PlacementReady (v2.2)

**Reference:** Proposed Database Diagram in `PlacementReady_Project_Description_v2.2.pdf` (Page 4).  
*Note: This is Phase 0 documentation only. No SQLAlchemy models or migrations are created in this phase.*

---

## 1. Core Proposed Entities (v2.2 Diagram)

| Table | Columns (v2.2) | Primary Key | Foreign Keys / Relationships |
| :--- | :--- | :--- | :--- |
| **`users`** | `id`, `email`, `password_hash`, `role` | `id` | Referenced by `student_profiles.user_id`, `student_skills.user_id`, `assessment_results.user_id` |
| **`roles`** | `id`, `name` | `id` | Referenced by `student_profiles.target_role_id`, `job_descriptions.role_id` |
| **`student_profiles`** | `user_id`, `target_role_id` | `user_id` (or surrogate `id` + unique `user_id`) | `user_id` → `users.id`; `target_role_id` → `roles.id` |
| **`skills`** | `id`, `name` | `id` | Referenced by `student_skills.skill_id`, `job_skills.skill_id`, `questions.skill_id`, `assessment_results.skill_id` |
| **`student_skills`** | `user_id`, `skill_id`, `self_rating` | `(user_id, skill_id)` | `user_id` → `users.id`; `skill_id` → `skills.id` |
| **`job_descriptions`** | `id`, `role_id`, `source`, `date`, `text` | `id` | `role_id` → `roles.id`; referenced by `job_skills.job_id` |
| **`job_skills`** | `job_id`, `skill_id` | `(job_id, skill_id)` | `job_id` → `job_descriptions.id`; `skill_id` → `skills.id` |
| **`questions`** | `id`, `skill_id`, `text`, `answer` | `id` | `skill_id` → `skills.id` |
| **`assessment_results`** | `user_id`, `skill_id`, `score`, `taken_on` | `(user_id, skill_id, taken_on)` or surrogate `id` | `user_id` → `users.id`; `skill_id` → `skills.id` |

---

## 2. Entity-Relationship Overview

```mermaid
erDiagram
    users ||--o| student_profiles : has
    roles ||--o{ student_profiles : target_role
    users ||--o{ student_skills : lists
    skills ||--o{ student_skills : rated_in
    roles ||--o{ job_descriptions : categorizes
    job_descriptions ||--o{ job_skills : contains
    skills ||--o{ job_skills : requested_in
    skills ||--o{ questions : tested_by
    users ||--o{ assessment_results : completes
    skills ||--o{ assessment_results : scored_for
```

---

## 3. Additional Entities Likely Required in Later Phases
To support all v2.2 features cleanly without overloading the initial core tables, the following additional entities are identified for future schema design (Phase 2 / respective feature phases):

1. **`student_projects`** (`id`, `user_id`, `title`, `description`, `skills_used`, `created_at`) — supports Student Portal feature #5 (projects & courses).
2. **`student_courses`** (`id`, `user_id`, `course_name`, `provider`, `completion_status`) — supports Student Portal feature #5.
3. **`question_options` / `question_metadata`** (or columns `options_json`, `explanation`, `is_reviewed` on `questions`) — v2.2 Section 5 specifies short **multiple-choice tests with explanations for incorrect answers**, reviewed before use.
4. **`skill_aliases`** (`id`, `alias_name`, `canonical_skill_id`) — supports controlled skill taxonomy and normalization across ~90 job descriptions.
5. **`learning_resources`** (`id`, `skill_id`, `title`, `url`, `resource_type`, `difficulty`) — supports the Personalized Learning Roadmap.
6. **`learning_progress`** (`id`, `user_id`, `resource_id`, `status`, `updated_at`) — supports Learning Progress Tracking.
7. **`consent_records` / `audit_logs`** — supports DPDP Act 2023 informed consent tracking and admin review traceability.
