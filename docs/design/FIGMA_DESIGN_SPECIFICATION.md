# PlacementReady — Figma Design Specification

**Inspected Source:** `https://www.figma.com/design/GVenqT05w0Rvfsz82Pd4Cv/Untitled?node-id=0-1`  
**File Key:** `GVenqT05w0Rvfsz82Pd4Cv` | **Page Inspected:** `Page 1` (`0:1`)  
**Phase:** A5.0 – Figma Design Inspection *(Documentation only; no frontend code generated)*

---

## 1. Design Overview & File Structure Findings

- **Visual Identity:** Mature, institutional **purple-and-white** enterprise SaaS interface featuring **Ganpat University** + **PlacementReady** branding in a dark navy/purple sidebar paired with a light lavender-tinted canvas and crisp white cards.
- **Important Technical Observation (Rasterized Mockups):**
  - `Page 1` (`0:1`) is the only page in the Figma file.
  - All frames and canvas items are **flattened raster PNG screenshots** (`image 28` through `image 61`) rather than native Figma vector layers, Auto Layout frames, or reusable Figma component sets.
  - `get_variable_defs` returned no Figma Variables or Color/Text Styles. Consequently, exact CSS hex codes, pixel font sizes, and spacing values are **not programmatically inspectable** from Figma metadata and are documented below as **visually observed tokens** to be standardized in Tailwind CSS during Phase A5.

---

## 2. Visual Design Tokens (Observed)

### 2.1 Color System
| Role | Visual Appearance | Suggested Tailwind / CSS Mapping |
| :--- | :--- | :--- |
| **Sidebar Background** | Deep dark navy-purple gradient with subtle purple wave graphic at bottom | `#0F0A2E` → `#1E1047` |
| **Sidebar Active Item** | Bright royal-to-indigo purple pill (`rounded-lg`) | `#6D28D9` / `#7C3AED` |
| **Sidebar Sub-item Active** | Muted translucent purple highlight | `rgba(124, 58, 237, 0.25)` |
| **Main Page Canvas** | Soft cool off-white / very light lavender gray | `#F8F7FC` |
| **Card & Table Surface** | Crisp white with subtle light border and soft shadow | `#FFFFFF` / border `#E5E7EB` |
| **Primary Accent / CTA** | Vivid royal purple (`+ Add Student`, `Start Assessment`, `Edit Profile`, progress bars, chart primary series) | `#6D28D9` / `#7C3AED` |
| **Secondary Accent Surface** | Soft lavender tint (icon badges, secondary Quick Action buttons, active sub-tabs, `Ctrl K` badge) | `#F3E8FF` / `#EDE9FE` |
| **Primary Text** | Deep slate / near-black | `#0F172A` / `#1E293B` |
| **Secondary / Subtitle Text** | Cool muted slate | `#64748B` |
| **Semantic – Success** | Green badge/trend text (`Eligible`, `Published`, `Strong`, `+4.7%`) | `#15803D` on `#DCFCE7` |
| **Semantic – Warning** | Amber badge (`In Progress`, `Draft`, `Moderate`) | `#B45309` on `#FEF3C7` |
| **Semantic – Danger / Gap** | Red/Rose badge (`Due Today`, `Gap`, `Error`, `-8.4%`) | `#B91C1C` on `#FEE2E2` |
| **Semantic – Info** | Blue badge (`Scheduled`, `Assessment`, `Info`) | `#1D4ED8` on `#DBEAFE` |

### 2.2 Typography System
- **Font Family:** Clean geometric sans-serif (e.g., `Inter` / `Plus Jakarta Sans` style).
- **Hierarchy Observed:**
  - **Page Title:** Bold (`~24–28px`), preceded by a vertical purple accent bar (`~4px` wide).
  - **Page Subtitle:** Regular (`~13–14px`), muted slate directly beneath the title.
  - **Section / Card Headings:** Semi-bold (`~16–18px`), often paired with a leading purple outline icon.
  - **KPI Numerals:** Large bold (`~24–28px`) with tabular alignment and inline trend deltas (`↑ +6%`, `↓ -8.4%`).
  - **Table Headers & Body:** Compact readable density (`~12–14px`) with sortable column chevrons.

### 2.3 Spacing & Layout System
- **Desktop Shell:** Fixed left sidebar (`~240–260px`) + full-height main content column (`top header` + `scrollable content area`).
- **Top Header Bar:** Fixed height (`~64px`), white background, left-aligned global search input (`Ctrl K` pill), right-aligned notification bell (with unread badge dot) and user profile chip (circular purple initials avatar, name, role/semester subtitle, dropdown chevron).
- **Grid Proportions:**
  - Top KPI row: 4 equal cards (Student/Admin Dashboards) or 5 equal cards (Admin Reports & Settings pages).
  - Admin Management Body: 2-column split (`~65%` directory/data table on left, `~35%` donut chart + recent activity/insights cards on right).

---

## 3. Reusable Component Inventory

### Shared Shell & Navigation
1. **Portal Sidebar:** Ganpat University logo + PlacementReady logo, collapsible navigation groups, nested sub-links, bottom `v2.2` version label.
2. **Global Top Header:** Search input with `Ctrl K` hint, notification bell popover trigger, user profile menu, and (on Admin/Dashboard) `Semester: Jul – Dec 2026` selector.
3. **Page Header:** Vertical purple bar + title + subtitle + optional right-side CTA or semester dropdown.

### Data & Action Primitives
4. **KPI Stat Card:** Leading soft-tinted icon box, label, large metric value, green/red trend delta, comparison caption (`vs. previous semester`).
5. **Admin Quick Actions Bar:** Horizontal bar below KPIs with a lightning icon label, 1 solid-purple primary CTA, and 4 lavender-tinted secondary action buttons.
6. **Data Table Card:** Card header with icon/title, inline search input, multi-dropdown filters, sortable columns, checkbox selection, status pills, row action menu (`...`), and footer pagination (`Showing 1–5 of N`, `5 per page`, page buttons).
7. **Chart Cards (Recharts):** Donut ring chart with center metric & legend (Readiness, Branch Distribution, Assessment by Type, Skill Proficiency, Placement Outcome), vertical bar chart (Department-wise Placement Rate), and area/line trend chart (Performance).
8. **List / Activity Cards:** To-Do list with checkboxes & due badges, Upcoming Events/Assessments with date blocks, Recent Activities feed, Recommended Paths.
9. **Banner / Promo Cards:** University campus photo header banner (Student Dashboard & Assessments) and dark-purple gradient CTA banners (`Featured Course`, `Build a Stronger Profile`, `Drive Student Success`).

---

## 4. Screen Inventory

### 4.1 Student Portal Screens
| Node ID | Frame / Node Name | Image Asset | Notes |
| :--- | :--- | :--- | :--- |
| `1:62` | `Sutdent dashboard` *(typo in Figma)* | `image 28` | **Primary Student Shell Reference.** Readiness KPIs, To-Do, Events, Quick Actions. |
| `1:18` | `Assessments` | `image 35` | Sub-tabs: Assessments, Coding Practice, Mock Interviews, Interview Resources. *(Duplicate at `1:66`)* |
| `1:27` | `AI Mock Interviews` | `image 30` | Mock interview hub. *(Duplicate at `1:68`)* |
| `1:29` | `Student Portal – Interview Setup` | `image 31` | Interview configuration screen. |
| `1:31` | `Student Portal – Live AI Mock Interview` | `image 32` | Live interview session UI. *(Duplicate at `1:70`)* |
| `1:33` / `1:34` | `Student Portal – Mock Interview Feedback Report` | `image 33` | `1:33` frame is empty (`442×852`); `image 33` (`1:34`) is detached beside it. |
| `1:35` | `Student Portal – Coding Practice` | `image 34` | Coding practice tab view. |
| `1:37` | `Student Portal – Interview Resources` | `image 36` | Interview resources tab view. |
| `1:20` | `Student Portal – My Skills` | `image 37` | Overall Skill Score, Skill Summary, Readiness, My Skills table, Skill Gaps, Industry Demand, Career Insights. |
| `1:41` | `Student Portal – Alumni & Placement Insights` | `image 38` | Batch-level placement & alumni insights. |
| `1:22` | `Student Portal – Learning Roadmap` | `image 39` | Learning Hub / Roadmap with tabs, Featured Course, Learning Progress, Explore Courses, Recommended Paths. |
| `1:49` | `Student Portal – My Courses` | `image 40` | Enrolled & completed courses. |
| `1:51` | `Student Portal – Course Details & Learning Player` | `image 41` | Course modules & player view. |
| `1:53` | `Student Portal – Certificates & Achievements\` | `image 42` | Certificates & milestones. |
| `1:24` | `Student Portal – Opportunities` | `image 43` | Internships, jobs & campus drives list. |
| `1:57` | `Student Portal – Opportunity Details` | `image 44` | Job/drive details view. |
| `1:59` | `Student Portal – Resume Builder & ATS Scanner` | `image 45` | Resume upload/builder & ATS-style check. |
| `1:2` | `ai bot ` | `image 46` | AI Assistant view. |
| `1:8` | `Student Portal – Higher Studies & Education Loans` | `image 47` | Higher studies & loan EMI estimator. |
| `1:4` | `PROFILE` | `image 48` | My Profile (Overview, Academics, Skills, Experience, Projects, Achievements, Profile Completion). |
| `1:6` | `\settING` | `image 49` | Student Settings (Account, Security, Notifications, Privacy, Appearance, Language, Integrations, Data & Downloads, Help). |

### 4.2 Admin Portal Screens
| Node ID | Frame / Node Name | Image Asset | Notes |
| :--- | :--- | :--- | :--- |
| `1:64` | `admin ` | `image 50` | **Primary Admin Shell Reference.** Institution KPIs, Readiness Donut, Dept Bar Chart, Quick Actions, Recent Activities, Schedule. |
| `1:39` | `Admin Portal – Student Management` | `image 51` | Student Directory table, Branch Distribution donut, Recent Updates, Quick Actions. |
| `1:43` | `Admin Portal – Assessment Management` | `image 52` | Assessments Directory table, Assessment by Type donut, Upcoming Assessments, Quick Actions. |
| `1:45` | `Admin Portal – Skill Analytics & Gap Management` | `image 53` | Skill Gap Analysis table, Overall Skill Proficiency donut, Top Skill Gaps list, Quick Actions. |
| `1:47` | `Admin Portal – Placement Management` | `image 54` | Frame & image clipped (`442×852` / `422×238`) in Figma. |
| `1:55` | `Admin Portal – Learning & Content Management` | `image 55` | Course & content management view. |
| `1:15` | *(Unframed)* | `image 56` | **Reports & Analytics** (Trend line chart, Placement Outcome donut, Dept Performance table, Key Insights). |
| `1:14` | *(Unframed)* | `image 57` | **Settings – General Settings** (Platform/Academic/Notifications/Security/Appearance toggles, Admin Users, System Info). |
| `1:13` | *(Unframed)* | `image 58` | **Settings – User & Roles Management** (Admin Users Directory, Role Distribution donut, Role Permissions checklist). |
| `1:12` | *(Unframed)* | `image 59` | **Settings – Department & Programs Management** (Departments/Programs tabs, Programs by Type donut, Recent Updates). |
| `1:11` | *(Unframed)* | `image 60` | **Settings – Integrations Management** (Connected services directory, Integrations by Category donut, Recent Activity). |
| `1:16` | *(Unframed)* | `image 61` | **Settings – System Logs** (System Log Explorer table, Logs by Severity donut, Recent Critical Logs). |

### 4.3 Missing / Inaccessible Screens
- **Authentication Screens (Missing):** No Login, Student Registration, or Password/Session error screens exist in the Figma file.
- **UI State Screens (Missing):** No explicit Loading skeletons, Empty states, Error banners, or `403 Permission Denied` views are depicted.
- **Clipped Screen:** `1:47` (`Admin Portal – Placement Management`) is severely clipped in Figma and cannot be inspected at full resolution.
- **Responsive Breakpoints (Missing):** All screens are desktop-only (`16:9` aspect ratio ~`1672×941`); no tablet or mobile frames exist.

---

## 5. Navigation Structure

### Student Portal Sidebar
1. **Dashboard**
2. **Assessments & Interview Prep** *(expandable: Assessments, Coding Practice, Mock Interviews, Interview Resources)*
3. **Skills & Career Insights** *(expandable: My Skills, Alumni & Placement Insights)*
4. **Learning Centre** *(expandable: Learning Roadmap / Hub, My Courses, Certificates & Achievements)*
5. **Career Hub** *(expandable: Opportunities, My Applications, Resume Builder & ATS Scanner)*
6. **AI Assistant**
7. **Higher Studies & Loans**
8. **Profile & Settings** *(Profile, Settings)*

### Admin Portal Sidebar
1. **Dashboard**
2. **Student Management** *(All Students, Add Student, Import / Bulk Upload)*
3. **Assessment & Skill Analytics** *(Assessment Management, Skill Analytics, Question Bank)*
4. **Placement Management**
5. **Learning & Content Management**
6. **Reports & Analytics** *(Analytics Dashboard, Reports, Data Export, Custom Reports)*
7. **Settings** *(General Settings, User & Roles, Department & Programs, Integrations, System Logs)*

---

## 6. Recommended Improvements & Implementation Notes (No Identity Changes)

1. **Design Missing Auth & State Views:** Create Login and Student Registration pages plus reusable `LoadingState`, `EmptyState`, `ErrorState`, and `PermissionDenied` components matching the purple-and-white palette.
2. **Align v2.4 Compliance Disclosures:**
   - On **My Skills / Skill-Gap Report**, display **Assessment Coverage** separately from **Verified Match Score**, label untested skills as **"Not yet assessed"**, and include the guidance-only disclaimer.
   - On **Education Loans**, display the **"Estimates only, not financial advice"** disclaimer.
3. **Update Version Badge:** Change the sidebar footer label from `v2.2` to the current version or environment tag.
4. **Respect MVP Scope (v2.3/v2.4):** Build the **Auth + Student/Admin Shell + Core Intelligence MVP** pages first (Dashboard, My Skills/Gap Report, Assessments, Learning Roadmap, Profile/Settings, Admin Dashboard, Student/Assessment/Skill Analytics) before Phase 2/3 modules (Opportunities, ATS, AI Mock Interview, Integrations).
5. **Clean Up Figma Canvas (Optional for Designer):** Remove the 3 duplicate frames (`1:66`, `1:68`, `1:70`), wrap `1:11`–`1:16` into named frames, fix `1:33`/`1:34` and clipped `1:47`, and standardize frame naming (`Sutdent dashboard`, `\settING`).
