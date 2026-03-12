# Business Rules

This document defines the non-negotiable business logic for the AluminiumWood ERP.
Claude must read this before implementing any feature that touches pricing, jobs, or payments.

---

## Quotation Rules
- A quote expires after 30 days by default (configurable per quote)
- Quote versions are immutable — editing creates a new version, old versions are archived
- A quote can only be converted to a job order if status = `approved`
- Discounts require Manager role approval if > 10%
- Labour is calculated separately from materials — never mix them in line items
- Tax (VAT 10% in Bahrain) is always applied LAST, after discounts
- Multi-currency quotes must store both original currency AND BHD equivalent at time of creation

## Job Order Rules
- Job order stages (in order): `cutting → assembly → polish → qa → dispatch → installed`
- A stage cannot be marked complete without uploading at least one photo
- QA stage requires a supervisor sign-off, not just a worker
- A job cannot move to `dispatch` if inventory stock was insufficient at `cutting` stage
- Delay alerts fire if a job stage has not advanced within its estimated time + 20% buffer

## Inventory Rules
- Stock is deducted automatically when a job reaches `cutting` stage
- If stock is insufficient, job is paused and a purchase requisition is auto-created
- Reorder alerts trigger when stock falls below `reorder_level` for that material
- Waste is recorded per job — materials used vs materials quoted
- Supplier documents (trade licenses, etc.) expire alerts fire 30 days before expiry

## Workforce / Wage Rules
- Workers are paid daily rates OR project rates — never both on the same job
- Attendance is recorded via face scan OR QR code — both are valid
- Advances are deducted from next payroll automatically
- Overtime is flagged for Manager review — not auto-paid
- Workers cannot be assigned to a job if they are already at full capacity

## Billing Rules
- Payment splits: Advance (configurable %), Mid-point (configurable %), Completion
- Invoices are VAT-ready (10%) and PDF-generated
- Overdue reminders: Day 7 and Day 14 after due date (automated)
- Receipts are auto-generated upon payment confirmation
- Payment cannot be marked received without Finance role confirmation

## User Role Permissions
| Action                  | Admin | Manager | Accountant | Worker |
|-------------------------|-------|---------|------------|--------|
| Create quotes           | ✅    | ✅      | ❌         | ❌     |
| Approve discounts >10%  | ✅    | ✅      | ❌         | ❌     |
| Convert quote to job    | ✅    | ✅      | ❌         | ❌     |
| Mark stages complete    | ✅    | ✅      | ❌         | ✅*    |
| Confirm payments        | ✅    | ❌      | ✅         | ❌     |
| View profit-loss        | ✅    | ✅      | ✅         | ❌     |
| Manage workers          | ✅    | ✅      | ❌         | ❌     |
| System settings         | ✅    | ❌      | ❌         | ❌     |

*Workers can mark their own assigned stages only

## WhatsApp Automation Rules
- All WhatsApp messages use approved templates (required by WhatsApp Business API)
- Auto follow-up: Day 3 and Day 7 after quote sent (if no response)
- Client update at 80% job completion (automatic)
- Pre-visit alert sent 24 hours before installation appointment
- Feedback form sent 24 hours after job marked `installed`

## Client Portal Rules
- Client can only see their own quotes, jobs, and invoices
- Client cannot modify anything — read-only + feedback submission
- Status updates pushed to portal every 3 days minimum
- Client authentication via OTP to their registered phone number
