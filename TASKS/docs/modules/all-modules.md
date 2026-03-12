# Module Specifications

Reference this before building any module. Each module has its own section.
For API routes, see `docs/api-contracts.md`.

---

## Module 1: CRM & Enquiry Management

**Purpose:** Capture and manage all leads and customer relationships.

**Key screens:** Lead list, Lead detail, Customer profile, Follow-up queue

**Data:** customers, users (sales)

**Automations:**
- Auto WhatsApp reply when new enquiry received (send catalog link)
- Follow-up reminder at Day 3 and Day 7 if no quote sent
- Customer rating recalculated on every completed job (formula: order frequency × avg order size, normalized 1–5)

**Rules:** See `docs/business-rules.md` — CRM section

---

## Module 2: Quotation & Cost Estimator

**Purpose:** Build accurate, professional quotes with real-time pricing.

**Key screens:** Quote builder, Quote list, Quote detail/PDF preview, Version history

**Data:** quotes, quote_items, materials, customers

**Automations:**
- Alert sales team if client opens quote (WhatsApp/email read receipt)
- Auto-update draft quotes if material prices change (flag for review, not auto-change)
- Expiry notification to customer 3 days before quote expires

**Rules:** See `docs/business-rules.md` — Quotation Rules

---

## Module 3: Inventory & Material Flow

**Purpose:** Real-time stock management with auto-deduction.

**Key screens:** Stock dashboard, Material list, Stock-in form, Purchase requisitions, Supplier list

**Data:** materials, inventory_movements, suppliers

**Automations:**
- Deduct stock when job hits `cutting` stage
- Create purchase requisition if insufficient stock
- Alert when stock < reorder_level
- Alert 30 days before supplier license expiry

---

## Module 4: Job Order & Production Tracking

**Purpose:** Convert quotes to jobs, track through factory stages.

**Key screens:** Job board (kanban), Job detail, Stage completion form, Production supervisor dashboard

**Data:** job_orders, job_stages, workers, materials

**Automations:**
- Daily task list auto-sent to assigned workers (WhatsApp)
- Delay alert if stage overdue (estimated time + 20%)
- Client WhatsApp update at 80% completion

---

## Module 5: Workforce Management

**Purpose:** Manage workers, attendance, wages, and performance.

**Key screens:** Worker list, Attendance log, Payroll calculator, Performance dashboard

**Data:** workers (+ users), attendance, payroll_records

**Automations:**
- Auto wage calculation from attendance
- Shift allocation suggestions based on active jobs
- Advance deduction from next payroll

---

## Module 6: Installation & Site Management

**Purpose:** Coordinate field teams for installation and site visits.

**Key screens:** Site visit calendar, Route planner, Installation checklist, Issue tracker

**Data:** installations, site_visits, job_orders

**Automations:**
- Pre-visit WhatsApp alert to client 24 hours before
- Auto-generate job checklist from job type
- Google Maps route optimization for multi-site days

---

## Module 7: Billing, Payments & Accounting

**Purpose:** VAT-ready invoicing, payment tracking, financial reporting.

**Key screens:** Invoice list, Invoice detail/PDF, Payment tracker, Ledger

**Data:** invoices, payments, customers

**Automations:**
- Auto-ledger entry on payment confirmation
- Overdue reminder at Day 7 and Day 14
- Daily invoice summary to Finance team

---

## Module 8: Document Management & Legal

**Purpose:** Central repository for all business documents.

**Key screens:** Document library, Upload form, Supplier documents, Contract viewer

**Data:** documents (S3 metadata), suppliers

**Automations:**
- Auto-folder creation when new job or client created
- Smart auto-naming: `[CustomerName]_[JobID]_[DocType]_[Date]`
- Google Drive / OneDrive sync (phase 2)

---

## Module 9: Dashboard & Reporting

**Purpose:** Real-time business intelligence for management.

**Key screens:** Main dashboard, Revenue reports, Material reports, Worker performance, P&L

**Data:** Aggregated from all modules

**Automations:**
- Scheduled email reports (daily/weekly, configurable)
- Alert for low-margin jobs (< configurable threshold)

---

## Module 10: User Access & Security

**Purpose:** Role-based access control, audit trail, security.

**Key screens:** User management, Role assignment, Audit log, Login history

**Data:** users, audit_logs, sessions

**Automations:**
- Auto-logout after 30 minutes idle
- Alert on logins outside business hours
- OTP required for sensitive actions (delete, approve large discount)

---

## Module 11: Client Portal (Optional Add-On — Phase 2)

**Purpose:** Give clients self-service access to their project status.

**Key screens:** Client dashboard, Quote download, Job status, Feedback form

**Data:** customers (read-only views)

**Automations:**
- Status push every 3 days
- Feedback form request 24 hours after job marked `installed`
