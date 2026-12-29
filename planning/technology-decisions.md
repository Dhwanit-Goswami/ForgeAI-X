# Technology Decisions — PlacementReady (v2.3 & v2.4)

All technology choices prioritize **free and open-source tools** and align with v2.3 Section 7 and v2.4 Section 2.

| Layer | Selected Stack | Architectural & Production Rationale |
| :--- | :--- | :--- |
| **Frontend Core** | React + Vite + JavaScript/JSX | Fast local dev, reusable components, typed API contracts, zero licensing cost. |
| **Styling & UI** | Tailwind CSS + Lucide React | Utility-first **purple-and-white** enterprise SaaS styling, layout lock consistency, crisp minimal icons. |
| **Routing & HTTP** | React Router + Axios | Separate Student & Admin portal shells, centralized API client/error handling, usability route guards (auth enforced server-side). |
| **Charts** | Recharts | Accessible interactive charts for role-wise demand, match/coverage visuals, and anonymized cohort gaps. |
| **Backend API** | Python + FastAPI + Pydantic | Versioned REST endpoints (`/api/v1/*`), strict Pydantic validation, service-layer separation, rate limiting, structured logging. |
| **ORM & Migrations** | SQLAlchemy 2.x + Alembic | Relational constraints, explicit indexes, transactions, connection pooling, and reviewed/reversible schema migrations. |
| **Database** | PostgreSQL | Reliable open-source RDBMS for relational integrity, cohort aggregations, audit logs, and daily backup/restore drills. |
| **Data Analysis** | Python + Pandas + NumPy | Deterministic skill normalization, demand calculation, and weighted match-score/coverage computation (strictly separate from AI). |
| **Background Jobs & Storage** | Async/worker job queue + private file storage | Offloads slow JD/resume parsing, bulk imports, and report generation with idempotent retries; stores uploads outside public web root. |
| **Testing & Observability** | Pytest + Vitest + Structured Logs | Automated unit, API integration, security/isolation, E2E, performance, and recovery tests with PII/secret log redaction. |
| **Tooling** | Google Antigravity + Git + GitHub | Incremental, reviewable phased delivery with strict release gates. |
