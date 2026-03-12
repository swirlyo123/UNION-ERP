# AluminiumWood ERP

Custom ERP system for an aluminium and wood fabrication business in Bahrain.
Built by Unfold Creative Studio.

## Quick Start

```bash
# Clone and install
git clone <repo>
cd aluminium-wood-erp
cp docs/env-setup.md .  # Follow instructions inside

# Start all services
docker-compose up

# In separate terminals:
cd frontend && npm install && npm run dev   # http://localhost:3000
cd backend  && npm install && npm run dev   # http://localhost:4000
```

## Documentation
- `CLAUDE.md` — AI assistant context (read this first)
- `docs/build-plan.md` — Phase-by-phase build order
- `docs/business-rules.md` — Non-negotiable business logic
- `docs/database-schema.md` — All DB tables and columns
- `docs/modules/all-modules.md` — Feature specs per module
- `docs/env-setup.md` — Environment variables

## Tech Stack
React/Next.js · Node.js/Express · PostgreSQL · Flutter · AWS

## Modules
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
11. Client Portal *(Phase 2)*

## Current Phase
**Phase 0 — Foundation** (not started)
See `docs/build-plan.md` for checklist.
