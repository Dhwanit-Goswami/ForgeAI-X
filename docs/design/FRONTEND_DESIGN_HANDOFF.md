# PlacementReady — Frontend Design Handoff

**Authoritative References:**
- Figma File: `https://www.figma.com/design/GVenqT05w0Rvfsz82Pd4Cv/Untitled?node-id=0-1`
- Exported Screenshots: `docs/design/reference/student/` & `docs/design/reference/admin/` (see [SCREENSHOT_INDEX.md](./reference/SCREENSHOT_INDEX.md))
- Product & Engineering Specs: `docs/reference/PlacementReady_v2.3_Product_Spec_and_v2.4_Production_Addendum.pdf`

---

## 1. Visual Design System & Tokens

### 1.1 Color Palette (Visually Observed from Exported PNGs)
*Note: Because the Figma file contains rasterized PNGs with no Figma Variables, hex values below are standardized Tailwind equivalents matching the inspected screenshots.*

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-sidebar-start` | `#0F0A2E` | Top of dark navy-purple sidebar gradient |
| `--bg-sidebar-end` | `#1E1047` | Bottom of sidebar gradient (with subtle purple wave) |
| `--bg-canvas` | `#F8F7FC` | Main portal background behind cards |
| `--bg-surface` | `#FFFFFF` | Card, table, and top header surface |
| `--bg-lavender-tint` | `#F3E8FF` | Icon badges, secondary Quick Actions, active sub-tabs, `Ctrl K` pill |
| `--bg-lavender-soft` | `#F5F3FF` | Active sub-nav item background, table row hover |
| `--brand-primary` | `#6D28D9` | Primary CTA buttons, active sidebar pill, vertical title bar |
| `--brand-primary-hover` | `#5B21B6` | Primary button hover state |
| `--brand-accent` | `#7C3AED` | Chart primary series, progress bars, active tab underline |
| `--text-primary` | `#0F172A` | Headings, KPI numerals, primary table text |
| `--text-secondary` | `#64748B` | Subtitles, metadata captions, table headers |
| `--border-subtle` | `#E2E8F0` | Card borders, table dividers, input borders |
| `--status-success` | `#15803D` / `#DCFCE7` | Eligible, Published, Strong, positive deltas (`+4.7%`) |
| `--status-warning` | `#B45309` / `#FEF3C7` | In Progress, Draft, Moderate |
| `--status-danger` | `#B91C1C` / `#FEE2E2` | Due Today, Gap, Error, negative deltas (`-8.4%`) |
| `--status-info` | `#1D4ED8` / `#DBEAFE` | Scheduled, Assessment, Info |

### 1.2 Typography & Spacing
- **Font Family:** Sans-serif (`Inter` / system geometric sans), tabular numerals (`tabular-nums`) for KPIs and tables.
- **Page Heading:** `24px–28px` bold (`#0F172A`) with a `4px × 28px` `#6D28D9` vertical bar on the left; subtitle `13px–14px` (`#64748B`) directly below.
- **Card Headings:** `16px–18px` semi-bold with a `18px` purple outline icon.
- **Spacing Scale:** `4px`/`8px` Tailwind grid (`p-6` page padding, `gap-4`/`gap-5` card grids, `rounded-xl` cards, `rounded-lg` buttons/inputs).

---

## 2. Shell, Sidebar & Header Architecture

### 2.1 Shared App Shell (Layout Lock Rules)
- **Left Sidebar (`w-64`, fixed on desktop, collapsible drawer on mobile/tablet):**
  - Top branding: **Ganpat University®** crest + wordmark, followed by **PlacementReady** (`P` badge + wordmark).
  - Collapsible parent groups with chevron indicators; active parent gets solid `#6D28D9` pill; active child sub-item gets soft lavender highlight.
  - Footer: Version badge (`v2.4` / `MVP`, replacing the `v2.2` mockup label).
- **Top Header (`h-16`, `#FFFFFF`, bottom border `#E2E8F0`):**
  - Left: Global search bar (`Search for...` + `Ctrl K` badge).
  - Right: Notification bell icon (with unread red dot) + User profile chip (circular `#6D28D9` initials avatar, full name, role/semester subtitle, dropdown chevron for profile/logout).

### 2.2 Student Portal Sidebar Navigation
1. **Dashboard** (`/student/dashboard`)
2. **Assessments & Interview Prep** → *Assessments*, *Coding Practice*, *Mock Interviews*, *Interview Resources*
3. **Skills & Career Insights** → *My Skills*, *Alumni & Placement Insights*
4. **Learning Centre** → *Learning Roadmap / Hub*, *My Courses*, *Certificates & Achievements*
5. **Career Hub** → *Opportunities*, *My Applications*, *Resume Builder & ATS Scanner*
6. **AI Assistant** (`/student/ai-assistant`)
7. **Higher Studies & Loans** (`/student/higher-studies`)
8. **Profile & Settings** → *Profile*, *Settings*

### 2.3 Admin Portal Sidebar Navigation
1. **Dashboard** (`/admin/dashboard`)
2. **Student Management** → *All Students*, *Add Student*, *Import / Bulk Upload*
3. **Assessment & Skill Analytics** → *Assessment Management*, *Skill Analytics*, *Question Bank*
4. **Placement Management** (`/admin/placements`)
5. **Learning & Content Management** (`/admin/learning`)
6. **Reports & Analytics** → *Analytics Dashboard*, *Reports*, *Data Export*, *Custom Reports*
7. **Settings** → *General Settings*, *User & Roles*, *Department & Programs*, *Integrations*, *System Logs*

---

## 3. Complete Inventory of All 33 Identified Screens

### 3.1 Student Portal (21 Screens)
1. **Student Dashboard (`1:62`, exported):** Campus banner + greeting (`Good Afternoon, <Name>`), 4 KPI cards (Placement Readiness %, Applications, Assessments Pending, Upcoming Interviews), 2-column middle row (Readiness Donut + horizontal skill-category progress bars; To-Do List with due badges), 2-column bottom row (Upcoming Events with date blocks; Quick Actions 4-tile grid).
2. **Assessments (`1:18`, exported):** Campus banner + sub-tabs (`Assessments`, `Coding Practice`, `Mock Interviews`, `Interview Resources`), 4 KPI cards (Completed, Avg Score, Percentile, Pending), 2-column body (Available Assessments list with category filter pills + `Start Assessment` purple buttons; Performance area chart + Upcoming Assessments).
3. **AI Mock Interviews (`1:27`, Phase 2):** Role-specific mock interview hub and history.
4. **Interview Setup (`1:29`, Phase 2):** Role, difficulty, and topic configuration form.
5. **Live AI Mock Interview (`1:31`, Phase 2):** Active question prompt, timer, and response capture UI.
6. **Mock Interview Feedback Report (`1:34`, Phase 2):** Rubric scores, observable evidence, and improvement tips.
7. **Coding Practice (`1:35`, Phase 2):** Coding problem directory and practice workspace.
8. **Interview Resources (`1:37`, Phase 2):** Curated interview prep guides.
9. **My Skills (`1:20`, exported):** Breadcrumb + title, 3 top summary cards (Overall Skill Score donut, Skill Summary counts, Placement Readiness badge), 2-column body (Left: My Skills table with proficiency badges & progress bars + `+ Add Skill`; Middle: Skill Gaps progress bars + Recommended to Improve cards; Right: Industry Skill Demand bars + Career Insights role-match list), bottom purple CTA banner (`Build a Stronger Profile` → `Create My Skill Plan`). *v2.4 Note: Must show Assessment Coverage separately and label untested skills "Not yet assessed".*
10. **Alumni & Placement Insights (`1:41`, Phase 3):** Verified batch-level placement patterns and alumni stories.
11. **Learning Roadmap / Hub (`1:22`, exported):** Breadcrumb + horizontal sub-tabs (`Browse Courses`, `My Courses`, `Saved`, `Resources`, `Webinars`, `Certifications`), Featured Course dark-purple banner + Learning Progress donut card (`62%`, completed/in-progress/not-started, hours, certificates, streak), Explore Courses filterable 4-card grid + Recommended Learning Paths sidebar.
12. **My Courses (`1:49`, Phase 3):** Enrolled/ongoing courses and resume-learning cards.
13. **Course Details & Learning Player (`1:51`, Phase 3):** Video/document player, modules, notes, lesson completion.
14. **Certificates & Achievements (`1:53`, Phase 3):** Earned certificates and milestone badges.
15. **Opportunities (`1:24`, Phase 2):** Searchable/filterable campus drives, internships, and jobs.
16. **Opportunity Details (`1:57`, Phase 2):** Role requirements, eligibility, selection stages, apply/save actions.
17. **Resume Builder & ATS Scanner (`1:59`, Phase 2):** Resume upload/editor + ATS-style compatibility check against a JD.
18. **AI Assistant (`1:2`, Phase 2):** Conversational study and career guidance interface.
19. **Higher Studies & Education Loans (`1:8`, Optional/Phase F):** Postgraduate info, scholarships, and indicative EMI calculator (with "estimates only, not financial advice" disclaimer).
20. **My Profile (`1:4`, exported):** Purple-tinted campus profile banner (avatar, name, degree/semester, email, phone, location) + `Edit Profile` button, horizontal tabs (`Overview`, `Academics`, `Skills`, `Experience`, `Projects`, `Achievements`), 2-column body (About Me, Academic Info, Quick Stats, Resume download/preview, Linked Accounts; right-side Profile Completion `85%` checklist).
21. **Settings (`1:6`, exported):** Left vertical settings sub-nav (`Account`, `Security`, `Notifications`, `Privacy`, `Appearance`, `Language & Region`, `Integrations`, `Data & Downloads`, `Help & Support`) + right detail panel (Account summary + `Change Password`, Personal Information grid, Notification toggles, Appearance selector).

### 3.2 Admin Portal (12 Screens)
1. **Admin Dashboard (`1:64`, exported):** Title + `Semester` selector, 4 KPI cards (Total Students, Active Assessments, Placement Offers, Avg Placement Rate), 3-column middle row (Placement Readiness donut, Department-wise Placement Rate bar chart, vertical Quick Actions stack), 3-column bottom row (Recent Activities feed, Upcoming Schedule, purple `Drive Student Success` card).
2. **Student Management (`1:39`, exported):** 4 KPI cards, horizontal Quick Actions bar (`+ Add Student`, `Import / Bulk Upload`, `Update Records`, `Export Data`, `Send Notification`), 2-column body (Left: `Student Directory` table with search, 4 dropdown filters, checkboxes, status pills, pagination; Right: `Branch Distribution` donut + `Recent Updates` feed).
3. **Assessment Management (`1:43`, exported):** 4 KPI cards, Quick Actions bar (`+ Create Assessment`, `Schedule Assessment`, `Manage Question Bank`, `Import Questions`, `Assessment Report`), 2-column body (`Assessments Directory` table; `Assessment by Type` donut + `Upcoming Assessments`).
4. **Skill Analytics & Gap Management (`1:45`, exported):** 4 KPI cards (Skills Assessed, Avg Skill Score, Skill Gaps Identified, Students at Risk), Quick Actions bar (`+ Identify Skill Gaps`, `Create Learning Plan`, `Assign Courses`, `Track Progress`, `Export Report`), 2-column body (`Skill Gap Analysis` table; `Overall Skill Proficiency` donut + `Top Skill Gaps` ranked list).
5. **Placement Management (`1:47`, clipped in Figma):** Placement drives, companies, eligible departments, placement funnel, JD upload & review.
6. **Learning & Content Management (`1:55`, MVP Supporting):** Course directory, content publishing, department targeting, enrollment/completion insights.
7. **Reports & Analytics (`1:15`, exported):** 5 KPI cards, Quick Actions bar, `Placement & Skill Performance Trend` area chart, `Placement Outcome` donut, `Department-wise Performance` table, `Key Insights` list.
8. **Settings – General (`1:14`, exported):** 5 KPI cards, Quick Actions bar, tabbed settings card (`Platform`, `Academic`, `Notifications`, `Security`, `Appearance`) with toggle switches & retention dropdown, `Admin Users` summary card, `System Information` card.
9. **Settings – User & Roles (`1:13`, exported):** 5 KPI cards, Quick Actions bar, `Admin Users Directory` table, `Role Distribution` donut, `Role Permissions` checklist card.
10. **Settings – Department & Programs (`1:12`, exported):** 5 KPI cards, Quick Actions bar, `Departments` / `Programs` tabbed directory table, `Programs by Type` donut, `Recent Updates` feed.
11. **Settings – Integrations (`1:11`, exported):** 5 KPI cards, Quick Actions bar, `Integrations Directory` table, `Integrations by Category` donut, `Recent Integration Activity` feed.
12. **Settings – System Logs (`1:16`, exported):** 5 KPI cards, Quick Actions bar, `System Log Explorer` table (Timestamp, User, Action, Module, Severity, Message), `Logs by Severity` donut, `Recent Critical Logs` feed.

---

## 4. Reusable Components, Interactions & Improvements
- **Reusable Components to Build in `frontend/src/components/`:** `PortalLayout` (Sidebar + Header), `PageHeader`, `KpiCard`, `QuickActionsBar`, `DataTable` (search + filters + pagination), `DonutChartCard`, `BarChartCard`, `AreaChartCard`, `StatusBadge`, `StateBoundary` (`LoadingState`, `EmptyState`, `ErrorState`, `PermissionDenied`), `ConfirmModal`.
- **Interactions:** `Ctrl K` global search modal, collapsible sidebar groups, real Quick Action modals/drawers (no decorative buttons per v2.4), client-side table sorting/filtering paired with server-side pagination.
- **Responsive Design:** Desktop-first (`>=1280px` 2–3 column grids), tablet (`768px–1279px` collapsible sidebar + 2-col KPIs), mobile (`<768px` drawer sidebar, stacked 1-col cards, horizontal-scroll tables).
- **Visual Improvements (Preserving Identity):** Add missing **Login** and **Student Register** pages in the same purple-and-white + Ganpat University style; add explicit Loading/Empty/Error/403 states; update `v2.2` footer tag; add v2.4 "Not yet assessed" and "guidance only" disclosures on `My Skills` / Gap Report.
