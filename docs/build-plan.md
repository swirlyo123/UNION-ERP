# Build Plan & Phasing

This defines the order to build modules. Follow this sequence strictly.
Each phase must be fully tested before starting the next.

---

## Phase 0 — Foundation (Do First, Before Any Module)
**Goal:** Project scaffold, auth, DB, CI/CD pipeline working end-to-end.

- [ ] Monorepo setup (frontend + backend + shared)
- [ ] PostgreSQL setup + migration system (using `node-pg-migrate`)
- [ ] Base tables: users, customers (schema in `docs/database-schema.md`)
- [ ] Auth system: OTP login via phone, JWT tokens, role middleware
- [ ] API boilerplate: Express + Zod validation + error handler
- [ ] Frontend boilerplate: Next.js + Tailwind + i18n (Arabic/English) + RTL support
- [ ] Docker Compose for local dev
- [ ] Basic CI: typecheck + lint + test on every push
- [ ] Environment config: `.env.example` with all required variables documented

**Done when:** You can log in as Admin, see a dashboard shell, and the DB is running.

---

## Phase 1 — Core Sales Flow
**Goal:** The business can generate quotes and convert them to jobs.

- [ ] Module 2: Quotation & Cost Estimator (full)
- [ ] Module 1: CRM — customer management + lead tracking
- [ ] Module 3: Inventory — material catalog + pricing (no automation yet)
- [ ] Module 4: Job Orders — creation from quote, stage tracking

**Done when:** You can create a customer, build a quote, approve it, and create a job order.

---

## Phase 2 — Operations
**Goal:** Factory floor and field teams can use the system.

- [ ] Module 4 Automations: WhatsApp updates, delay alerts
- [ ] Module 5: Workforce — attendance, wages, payroll
- [ ] Module 6: Installation & Site Management
- [ ] Module 3 Automations: stock deduction, reorder alerts

**Done when:** Workers log attendance, jobs track through factory, installation is scheduled.

---

## Phase 3 — Finance & Documents
**Goal:** The business can invoice and get paid.

- [ ] Module 7: Billing, Payments & Accounting
- [ ] Module 8: Document Management
- [ ] PDF generation for quotes and invoices
- [ ] WhatsApp PDF sharing

**Done when:** Invoices are generated, payments tracked, overdue reminders firing.

---

## Phase 4 — Intelligence & Security
**Goal:** Management has visibility. System is secure.

- [ ] Module 9: Dashboard & Reporting
- [ ] Module 10: User Access & Security (audit logs, OTP gates)
- [ ] Performance optimization (indexes, query tuning)
- [ ] Security audit

**Done when:** Admin can see P&L, revenue, material usage. Audit log working.

---

## Phase 5 — Client Portal (Optional)
- [ ] Module 11: Client Portal
- [ ] Mobile app (Flutter) — read-only first, then actions

---

## What to Build First in Every Module
1. DB migrations
2. Backend API routes (with Zod validation + tests)
3. Frontend screens (connected to real API, not mock data)
4. Automations (BullMQ jobs)
5. Tests
