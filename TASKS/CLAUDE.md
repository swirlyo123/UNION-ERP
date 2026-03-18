# AluminiumWorks ERP — CLAUDE.md

## WHO
Client: Union World Aluminium (UWA), Bahrain
Built by: Unfold Creative Studio
This is a production system — real business, real data, not a prototype.

## WHY
UWA manually creates quotations, calculates material requirements, and 
tracks inventory using Google Sheets. This system replaces that with an 
internal ERP starting with quotation and BOM, expanding to full business 
lifecycle management.

## WHAT — Full ERP Scope (build in phases)
1. Quotation & Cost Estimator         ← PHASE 1 — BUILD THIS FIRST
2. Inventory & Material Flow          ← PHASE 1 — BUILD THIS FIRST
3. CRM & Enquiry Management           ← Phase 2
4. Job Order & Production Tracking    ← Phase 2
5. Workforce Management               ← Phase 3
6. Installation & Site Management     ← Phase 3
7. Billing, Payments & Accounting     ← Phase 3
8. Document Management & Legal        ← Phase 3
9. Dashboard & Reporting              ← Phase 4
10. User Access & Security            ← Phase 4
11. Client Portal                     ← Phase 5

## PHASE 1 SCOPE — What we are building now
- Window/door template creation (type + dimensions)
- Auto-calculation of materials (aluminum profiles, glass, 
  accessories, consumables) from templates
- Project creation (client, villa count, villa types)
- BOM generation per project
- Client-facing quotation PDF (matching UWA format exactly)
- Internal cost estimation sheet (with margins, labour, overheads)
- Basic inventory tracking (stock levels, what needs ordering)

## REFERENCE FILES
All source data is in /reference_hub.
Every decision about material codes, rates, villa types, window/door 
types, quotation format, and cost structure must come from these files.
Never invent or assume data not found in reference_hub.
Before building any feature, read SYSTEM_ANALYSIS.md and 
DATA_MODEL_PROPOSAL.md — these are the source of truth.

## HOW — Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React + Next.js (App Router)      |
| Backend    | Node.js + Express (REST API)      |
| Database   | PostgreSQL                        |
| Hosting    | Railway.app (Phase 1)             |
| PDF        | Puppeteer (HTML to PDF)           |
| Auth       | JWT + role-based                  |
| Storage    | S3-compatible (docs, photos)      |
| Queue      | BullMQ (future automations)       |

## Monorepo Structure
```
/frontend          Next.js web app
/backend           Node.js REST API
/reference_hub     All client-provided source files (READ ONLY)
/docs              Architecture, specs, schema
  /docs/modules/           Module specs
  /docs/database-schema.md
  /docs/api-contracts.md
  /docs/business-rules.md
/.claude/commands  Custom slash commands
```

## Coding Rules — ALWAYS FOLLOW
- TypeScript everywhere, strict mode
- Frontend: functional components + hooks only
- Backend: async/await only, no callbacks
- All DB queries through repository layer — no raw SQL in controllers
- Every API route must have Zod input validation
- Every module must have a test file
- Never hardcode secrets — use .env
- Dates: store UTC, display Bahrain time (UTC+3)
- Currency: Bahraini Dinar (BHD), store as integers (fils)
- Never use `any` in TypeScript — use `unknown` if truly needed

## Commands
```bash
# Frontend
cd frontend && npm run dev
cd frontend && npm run build
cd frontend && npm run typecheck
cd frontend && npm run test

# Backend
cd backend && npm run dev
cd backend && npm run build
cd backend && npm run test
cd backend && npm run migrate
cd backend && npm run seed

# Full stack
docker-compose up
```

## Rules for Claude
1. Read reference_hub files before writing any code
2. Never assume data — flag gaps explicitly
3. Never hardcode values that belong in DB or config
4. Always document what was found vs what was assumed
5. If reference files contradict, flag it and ask before proceeding
6. Check SYSTEM_ANALYSIS.md and DATA_MODEL_PROPOSAL.md before 
   building any feature
7. Do not generate migrations manually — use migrate:create
8. Do not skip Zod validation on any API input
9. Do not create new DB tables without updating database-schema.md
10. Do not write business logic in React components
```

---

**Now run this prompt in Claude Code as Step 2:**
```
Read CLAUDE.md first to understand the full project context.

Then open /reference_hub and read EVERY file in it carefully, one by one.
Extract and document the following:

1. All aluminum profile codes — code, description, weight/m, 
   bar length, local supplier rate, Balexco rate
2. All accessory items — code, description, unit, rate, 
   qty per villa type where specified
3. All window types (W-01 to W-10+) — description, 
   configuration, glass type, locations where used
4. All door types (D-04 to D-14) — description, 
   configuration, glass type, locations where used
5. All villa types (D1, D2, D3) — full list of 
   windows and doors in each villa with dimensions
6. Quotation format — every section, field, 
   calculation, and formula used
7. Cost estimation structure — every line item, 
   percentage, and calculation logic
8. Labour cost structure — designations, rates, 
   how total labour is calculated
9. Installation tracking structure — statuses, 
   fields, how progress is recorded

Output as /docs/SYSTEM_ANALYSIS.md
Do NOT write any code.
Flag every unclear, missing, or contradictory piece of data.