# Technology Decisions — PlacementReady (v2.2)

All technology choices prioritize **free and open-source tools** with zero mandatory paid APIs or subscriptions.

| Layer | Selected Stack | Rationale |
| :--- | :--- | :--- |
| **Frontend Core** | React + Vite + JavaScript/JSX | Fast local dev server, component reusability, zero licensing cost, wide ecosystem. |
| **Styling & UI** | Tailwind CSS + Lucide React | Utility-first purple-and-white enterprise SaaS styling with crisp minimal icons. |
| **Routing & HTTP** | React Router DOM + Axios | Standard SPA portal routing with role guards and centralized API/auth interceptors. |
| **Charts** | Recharts | Declarative React charts for role-wise skill demand, match/coverage visuals, and cohort gaps. |
| **Backend API** | Python + FastAPI + Pydantic | High-performance async REST API, automatic OpenAPI docs, strict Pydantic request/response validation. |
| **ORM & Migrations** | SQLAlchemy 2.x + Alembic | Type-safe relational mapping and reproducible PostgreSQL schema migrations. |
| **Database** | PostgreSQL | Reliable open-source RDBMS suited for relational integrity and cohort aggregation queries. |
| **Data Analysis** | Python + Pandas + NumPy | Clean tabular normalization of ~90 JDs, skill frequency counting, and vectorized gap calculations. |
| **Testing** | Pytest + Vitest | Industry-standard open-source test runners for Python backend and Vite/React frontend. |
| **Tooling** | Google Antigravity + Git + GitHub | AI-assisted phased development with strict version control and review gates. |
