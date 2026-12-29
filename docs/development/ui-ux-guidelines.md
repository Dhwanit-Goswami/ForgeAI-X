# UI/UX Design Guidelines — PlacementReady

*Aligned in Phase A1 to the approved **Purple-and-White** enterprise SaaS interface direction.*

---

## 1. Design Direction
- **Style:** Minimal, modern, professional enterprise SaaS appearance.
- **Color System:** **Purple-and-white design system** — clean white primary surfaces, subtle neutral/tinted secondary surfaces, readable dark slate typography, and restrained purple accents for primary actions, active navigation, and key highlights.
- **Portal Separation:** Separate **Student Portal** and **Admin Portal** layouts and navigation shells, sharing a consistent component library and visual language.

---

## 2. Color & Surface Tokens

| Token / Surface | Specification |
| :--- | :--- |
| **Primary Background** | Crisp White (`#FFFFFF`) |
| **Secondary / Card Surface** | Neutral / Soft Gray-White (`#F8FAFC` / `#F9FAFB`) |
| **Subtle Purple Tint Surface** | Soft Lavender Tint (`#F5F3FF` / `#FAF5FF`) for active nav or callout highlights |
| **Primary Typography** | Dark Slate (`#0F172A` / `#1E293B`) |
| **Secondary Typography** | Muted Slate (`#475569` / `#64748B`) |
| **Primary Accent** | Restrained Enterprise Purple (`#6D28D9` / `#7C3AED`) |
| **Primary Accent Hover** | Deep Purple (`#5B21B6`) |
| **Borders** | Subtle Slate (`#E2E8F0`) |

### Semantic Status Colors
- **Success:** Restrained Green (`#15803D` text / `#F0FDF4` surface)
- **Warning:** Restrained Amber (`#B45309` text / `#FFFBEB` surface)
- **Error:** Restrained Red (`#B91C1C` text / `#FEF2F2` surface)
- **Info / Loading:** Restrained Purple/Slate neutral indicators

---

## 3. Layout, Typography & Component Standards
- **Consistent Typography & Spacing:** Uniform font hierarchy (headings, body, captions, tabular numerals for scores/weights) and consistent Tailwind spacing scale (`4px` / `8px` grid).
- **Consistent Component Design:** Standardized reusable primitives for buttons, inputs, select menus, cards, data tables, status badges, modals, and Recharts wrappers.
- **Responsive Layouts:** Cleanly adapts across desktop, tablet, and mobile viewports (collapsible sidebar + topbar shell for portals, responsive grids for cards and charts).
- **Required UI States:** Every data-driven view must implement clear **loading**, **empty**, **error**, and **success** states.
- **Accessible Contrast:** Maintain WCAG AA text-to-background contrast across all surfaces and interactive controls.

---

## 4. Strict Prohibitions
- **No unnecessary visual complexity**
- **No neon colors**
- **No excessive gradients**
- **No unnecessary animations**
