# PlacementReady Frontend

React + Vite + TypeScript + Tailwind CSS frontend foundation for **PlacementReady** (Phase A5.2), preserving the **Ganpat University + PlacementReady** purple-and-white enterprise SaaS design system.

---

## Prerequisites
- Node.js `v25.2.1` (or LTS `>= 20`)
- npm `11.6.3`

---

## Setup & Local Development (Windows PowerShell)

```powershell
cd C:\Users\hp\OneDrive\Desktop\MP02\frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

- **Local Dev URL:** `http://localhost:5173`
- **API Proxy:** `vite.config.ts` proxies `/api/*` to `http://127.0.0.1:8000` so local FastAPI calls work without CORS issues during development.

---

## Environment Variables
Configured in `.env.example`:
- `VITE_API_BASE_URL` — Default `/api/v1` (uses Vite proxy in dev)
- `VITE_APP_VERSION` — Default `v2.4-foundation`

---

## Available Scripts

```powershell
npm run dev      # Start Vite dev server
npm run build    # TypeScript check (tsc -b) + Vite production build
npm run lint     # Run ESLint
npm run test     # Run Vitest unit & component tests
```

---

## Folder Structure
- `src/api/` — Axios client (`client.ts` with single-flight `401` refresh interceptor), `authApi.ts`, `healthApi.ts`
- `src/styles/` — CSS custom property design tokens (`tokens.css`)
- `src/components/ui/` — `Button`, `Input`, `Card`, `StatusBadge`, `KpiCard`, `PageHeader`, `Breadcrumbs`, `DataTable`, `StateBoundary` (`LoadingState`, `EmptyState`, `ErrorState`, `PermissionDeniedState`, `AlertBanner`)
- `src/components/charts/` — `DonutChartCard` (Recharts)
- `src/components/layout/` — `PortalLayout`, `Sidebar`, `Header`, `navigation.ts`
- `src/context/` & `src/hooks/` — `AuthContext`, `useAuth`
- `src/routes/` — `ProtectedRoute`, `RoleGuard` (UX only; backend RBAC is authoritative)
- `src/pages/` — `auth/` (`LoginPage`, `RegisterPage`, `AdminLoginPage`), `student/` (`StudentDashboardPage`), `admin/` (`AdminDashboardPage`), `PortalModulePlaceholderPage`, `NotFoundPage`

---

## Known Limitations (Phase A5.2)
- Dashboard KPIs and charts display clearly labeled placeholder shells until Phase B/C backend APIs are built.
- Live PostgreSQL authentication requires creating a dedicated `placementready_dev` database, setting `backend/.env`, and running `alembic upgrade head` (PostgreSQL currently rejects default `postgres` password authentication).
