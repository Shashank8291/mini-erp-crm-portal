# 🏢 Mini ERP + CRM Operations Portal

A modern, unified full-stack ERP and CRM operations system designed for wholesale and distribution enterprises. Built with **Next.js (App Router) + TypeScript**, featuring a crisp light studio UI, bespoke tactile SVG iconography, Smart KPI Cards, 4-role RBAC security, and a resilient dual-mode database engine (**PostgreSQL** with automatic **in-memory `pg-mem`** fallback).

[![Live Portal](https://img.shields.io/badge/Live%20Portal-Netlify-00C7B7?logo=netlify&logoColor=white&style=for-the-badge)](https://shashank-erp-portal-2004.netlify.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?logo=github&logoColor=white&style=for-the-badge)](https://github.com/Shashank8291/mini-erp-crm-portal)

---

> 🚀 **Live Production Deployment:** [https://shashank-erp-portal-2004.netlify.app/](https://shashank-erp-portal-2004.netlify.app/)

---

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-Next.js%20Runtime-00C7B7?logo=netlify&logoColor=white)

---

## 🏗️ System Architecture

```text
┌──────────────────────────────────────────────────────────────────┐
│                 Client UI Layer (React 19 + Next.js)             │
│   App Router Pages • Studio Design CSS • Bespoke Physical SVG Icons   │
│   Typed Axios API Client (JWT Interceptor + Offline Mock Fallback│
└────────────────────────────────┬─────────────────────────────────┘
                                 │ HTTP / REST (/api/*)
                                 ▼
┌──────────────────────────────────────────────────────────────────┐
│             Next.js Route Handlers + Middleware Layer            │
│   Zod Schema Validation -> JWT Auth -> 4-Role RBAC Guard         │
└────────────────────────────────┬─────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────┐
│             Domain Services & Repositories Layer                 │
│   Services: auth, crm, erp, analytics (pure business logic)      │
│   Repositories: Parameterized SQL + BEGIN/COMMIT/ROLLBACK Txns   │
└────────────────────────────────┬─────────────────────────────────┘
                                 │ Raw SQL (pg driver)
                                 ▼
┌──────────────────────────────────────────────────────────────────┐
│                         Database Layer                           │
│   Primary: PostgreSQL (Local / Cloud)                            │
│   Fallback: In-Memory PostgreSQL (pg-mem) with Auto-Seeding      │
└──────────────────────────────────────────────────────────────────┘
```

### Architectural Principles
1. **Strict Separation of Concerns:** `UI Components ↔ Next.js API Route Handlers ↔ Domain Services ↔ SQL Repositories ↔ Database Pool`.
2. **ACID Transactional Stock Deduction:** Sales order confirmation, cancellation restoration, and manual stock movements execute inside `BEGIN / COMMIT / ROLLBACK` transactions with `SELECT ... FOR UPDATE` row locking.
3. **Auditable Point-in-Time Product Snapshots:** `order_items` stores immutable snapshots of `product_name_snapshot` and `product_price_snapshot` at purchase time.
4. **Dual Engine Database Resilience:** Connects to PostgreSQL when available, or automatically initializes an in-memory `pg-mem` SQL database seeded with **65 customers, 80 products, 150 orders, and 440 reconciled stock movements**.

---

## 📁 Project Structure

```text
erp-crm-portal/
├── public/                        # Static favicon & icon assets
├── src/
│   ├── app/                       # Next.js App Router (Pages & Thin API Route Handlers)
│   │   ├── (auth)/login/          # Login page
│   │   ├── (portal)/              # Protected workspace shell (Dashboard, Customers, Products, Stock, Orders, Profile)
│   │   ├── api/                   # REST Route Handlers (auth, customers, products, stock, orders, dashboard, health)
│   │   ├── globals.css            # Custom dark enterprise glassmorphism design system
│   │   ├── layout.tsx             # Root layout with AuthProvider & metadata
│   │   └── page.tsx               # Root redirect + legacy hash URL handler
│   ├── components/
│   │   ├── auth/                  # LoginView
│   │   ├── crm/                   # CustomersView
│   │   ├── erp/                   # DashboardView, ProductsView, StockMovementsView, OrdersView, ProfileView
│   │   ├── icons/                 # BespokeIcons (25+ custom tactile inline SVGs)
│   │   ├── layout/                # AppShell, Sidebar, ProtectedRoute
│   │   ├── ui/                    # KpiCard, PageHeader, LogoIcon
│   │   └── visuals/               # StudioBackdrop
│   ├── context/                   # AuthContext (JWT & role state)
│   ├── lib/                       # db.ts, env.ts, jwt.ts, response.ts, validators.ts, api-client.ts, seed/mock data
│   ├── middleware/                # rbac.ts (JWT + 4-role RBAC matrix enforcement)
│   ├── repositories/              # user.repo.ts, crm.repo.ts, erp.repo.ts, analytics.repo.ts
│   ├── services/                  # auth.service.ts, crm.service.ts, erp.service.ts, analytics.service.ts
│   └── types/                     # Centralized TypeScript DTOs & entity types
├── tests/                         # TypeScript API, RBAC & transaction integrity tests
├── .env.example
├── eslint.config.mjs
├── netlify.toml
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ and **npm** v9+
- *(Optional)* **PostgreSQL** v14+ (auto-falls back to `pg-mem` if not running)

### Installation & Local Development
```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure environment variables
cp .env.example .env.local

# 3. Start Next.js development server
npm run dev
```

Open **`http://localhost:3000`** in your browser.

### Scripts
- `npm run dev` — Start development server
- `npm run build` — Build production Next.js bundle
- `npm run start` — Start production Next.js server
- `npm run typecheck` — Run strict TypeScript check (`tsc --noEmit`)
- `npm run lint` — Run ESLint checks
- `npm test` — Run API, RBAC & ACID transaction integration tests
- `npm run seed` — Seed PostgreSQL database independently

---

## 🔑 Test Credentials & 4-Role RBAC Matrix

| Role | Email | Password | Permissions |
|---|---|---|---|
| **Admin** | `admin@erp.com` | `Admin@123` | Full access across all CRM, ERP, Stock, and Order workflows |
| **Sales** | `sales@erp.com` | `Sales@123` | Customer CRM, follow-up notes, sales order creation & confirmation |
| **Warehouse** | `warehouse@erp.com` | `Warehouse@123` | Product catalog management, IN/OUT stock movements, inventory audits |
| **Accounts** | `accounts@erp.com` | `Accounts@123` | Read-only ledger access to customers, products, orders & dashboard KPIs |
