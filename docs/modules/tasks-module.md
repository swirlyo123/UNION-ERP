# Task Management Module

## Purpose
Internal task tracking for the AluminiumWood team. Replaces the manual "Pending Points" spreadsheet.
Tracks who owns what, when it's due, and fires reminders via WhatsApp/email/SMS.

## Key Screens
1. **Task List** — filterable table matching original spreadsheet layout, with export to XLSX
2. **Task Form** — create / edit tasks, assign to multiple people, set reminders
3. **Task Detail** — full view, comment thread, audit trail, quick status change

## Table Columns (matching original spreadsheet)
| Column | Description |
|--------|-------------|
| SI No | Auto-increment display number |
| Project / Division | Project name or business division |
| Start Date | Date task was started |
| Task Description | Title / agenda of the task |
| Purpose | Why this task exists |
| Assigned By | User who created/assigned the task (auto-filled) |
| Status | pending / in_progress / done / overdue |
| Priority | urgent / high / medium / low |
| End Date | Due date |
| Remarks | Free text notes |

## Status Colours
| Status | Badge colour | Row tint |
|--------|-------------|----------|
| pending | gray | none |
| in_progress | blue | none |
| done | green | none |
| overdue | red | red-50 background |

## Priority Colours
| Priority | Colour |
|----------|--------|
| urgent | red |
| high | orange |
| medium | amber |
| low | gray |

## Export
- Button: **Export** → downloads `Pending-Points-YYYY-MM-DD.xlsx`
- Purple header row (#7C3AED) with white text
- Columns match the table above

## Automations (BullMQ)
1. **Overdue checker** — daily at 8 AM Bahrain time (UTC+3 = 05:00 UTC)
   Sets `status = overdue` for any task where `due_date < TODAY` and `status IN (pending, in_progress)`
2. **Reminder sender** — every 15 minutes
   Fires reminders where `remind_at <= NOW()` and `sent_at IS NULL`, then sets `sent_at = NOW()`
3. **On task create/update** — cancel pending reminders, queue new ones

## Role Permissions
| Action | Admin | Manager | Accountant | Worker |
|--------|-------|---------|------------|--------|
| Create task | ✅ | ✅ | ✅ | ✅ |
| Edit any task | ✅ | ✅ | ❌ | ❌ |
| Edit own task | ✅ | ✅ | ✅ | ✅ |
| Delete task | ✅ | ✅ | ❌ | ❌ |
| Change status | ✅ | ✅ | ✅ | ✅ (own tasks) |
| Add comments | ✅ | ✅ | ✅ | ✅ |

## Database Tables
See `docs/database-schema.md` → tasks, task_assignees, task_reminders, task_comments
