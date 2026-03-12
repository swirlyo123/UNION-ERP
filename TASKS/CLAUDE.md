# AluminiumWood ERP — CLAUDE.md

## WHY — Project Purpose
This is a production ERP system for an aluminium and wood fabrication business in Bahrain.
It manages the full business lifecycle: leads → quotes → production → installation → invoicing → reporting.
Built by Unfold Creative Studio. This is NOT a prototype — it will run a real business with real data.

## WHAT — System Overview
An 11-module ERP covering:
1. CRM & Enquiry Management
2. Quotation & Cost Estimator
3. Inventory & Material Flow
4. Job Order & Production Tracking
5. Workforce Management
6. Installation & Site Management
7. Billing, Payments & Accounting
8. Document Management & Legal
9. Dashboard & Reporting
10. User Access & Security
11. Client Portal (optional add-on)

Full feature specs → see `docs/modules/`
Database schema → see `docs/database-schema.md`
API contracts → see `docs/api-contracts.md`
Business rules → see `docs/business-rules.md`

## HOW — Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React + Next.js (App Router)      |
| Backend    | Node.js + Express (REST API)      |
| Mobile     | Flutter (Android/iOS)             |
| Database   | PostgreSQL                        |
| Hosting    | AWS / DigitalOcean                |
| APIs       | WhatsApp API, Google Maps, SMS    |
| Auth       | JWT + OTP (role-based)            |
| Storage    | S3-compatible (docs, photos)      |
| Queue      | BullMQ (automations/reminders)    |

## Monorepo Structure
```
/frontend          Next.js web app
/backend           Node.js REST API
/mobile            Flutter app (phase 2)
/shared            Types, validators, constants (shared)
/docs              Architecture, specs, schema docs
/.claude/commands  Custom Claude Code slash commands
```

## Coding Rules — ALWAYS FOLLOW
- Use TypeScript everywhere (strict mode)
- Frontend: functional components + hooks only, no class components
- Backend: async/await, never raw callbacks
- All DB queries go through the repository layer — NO raw SQL in controllers
- Every API route must have input validation (Zod)
- Every module must have a corresponding test file
- Never hardcode secrets — use `.env` and reference `docs/env-setup.md`
- Dates: always store as UTC, display as local (Bahrain = UTC+3)
- Currency: Bahraini Dinar (BHD) stored as integers (fils), displayed as formatted BHD
- All user-facing strings must support Arabic + English (i18n via `next-intl`)

## Commands
```bash
# Frontend
cd frontend && npm run dev       # Start dev server
cd frontend && npm run build     # Production build
cd frontend && npm run typecheck # TypeScript check
cd frontend && npm run test      # Run tests

# Backend
cd backend && npm run dev        # Start API server (nodemon)
cd backend && npm run build      # Compile TypeScript
cd backend && npm run test       # Jest tests
cd backend && npm run migrate    # Run DB migrations
cd backend && npm run seed       # Seed dev data

# Full stack
docker-compose up                # Spin up everything locally
```

## Git Workflow
- `main` = production only, protected
- `develop` = integration branch
- Feature branches: `feature/module-name-short-description`
- NEVER commit directly to main or develop
- Always create a branch before starting a feature

## Key Decisions Already Made
- PostgreSQL chosen over MySQL for JSONB support (product configs) and better full-text search
- BullMQ for job queues (WhatsApp reminders, alerts) — NOT cron jobs
- Next.js App Router (not Pages Router)
- Multi-tenant NOT required — single business, single DB
- Arabic is RTL — frontend must use `dir="rtl"` when language = Arabic

## What Claude Should NOT Do
- Do not generate migrations manually — use `npm run migrate:create name`
- Do not skip Zod validation on any API input
- Do not create new DB tables without updating `docs/database-schema.md`
- Do not write business logic in React components — keep it in hooks or API
- Do not use `any` type in TypeScript — use `unknown` if truly unknown
