# Claude Code Prompts — Task Management Module
# Copy and paste these ONE AT A TIME. Wait for each to finish before the next.

---

## PROMPT 1 — Read context and plan
Paste this first. It makes Claude understand the full picture before touching code.

```
Read the following files before doing anything:
- CLAUDE.md
- docs/database-schema.md
- docs/business-rules.md
- docs/modules/tasks-module.md

This is the Task Management module. We are replacing a manual Excel spreadsheet
called "Pending Points" that the team currently shares on WhatsApp.

Do not write any code yet. Summarise what you understand about:
1. The database tables needed
2. The API routes needed
3. The key business rules (status flow, overdue logic, reminders)

Then wait for my confirmation before proceeding.
```

---

## PROMPT 2 — Database migrations
Paste this after confirming the plan looks right.

```
Create the database migrations for the Task Management module.
Reference: docs/modules/tasks-module.md for exact column names and types.
Reference: docs/database-schema.md for existing tables and conventions.

Create migrations for:
1. tasks table
2. task_reminders table
3. task_comments table

Follow the same migration format used in the rest of the project.
Add all indexes listed in the tasks-module.md spec.
Do not create any other files yet.
```

---

## PROMPT 3 — Backend API
Paste this after migrations are done and confirmed.

```
Build the backend API for the Task Management module.
Reference: docs/modules/tasks-module.md for all routes, validation, and business rules.

Create in this exact order:
1. Zod validation schemas (taskSchemas.ts)
2. Repository layer (taskRepository.ts) — all DB queries here, no SQL in controllers
3. Controller (taskController.ts)
4. Router (taskRouter.ts) — wire all routes with role middleware
5. Register the router in the main app

Routes to implement (see tasks-module.md for full list):
POST /api/tasks
GET /api/tasks (with all filters from spec)
GET /api/tasks/my
GET /api/tasks/:id
PATCH /api/tasks/:id
PATCH /api/tasks/:id/status
DELETE /api/tasks/:id
POST /api/tasks/:id/comments
GET /api/tasks/:id/comments

Do not build the reminder or BullMQ logic yet — just the CRUD routes.
Do not build the frontend yet.
```

---

## PROMPT 4 — BullMQ automation
Paste this after the API is working.

```
Add the BullMQ automation jobs for the Task Management module.
Reference: docs/modules/tasks-module.md — Automation section.

Create:
1. Overdue checker job — runs daily at 8am Bahrain time (UTC+3)
   Sets status=overdue for all tasks where due_date < today and status IN (pending, in_progress)

2. Reminder sender job — runs every 15 minutes
   Sends WhatsApp/in-app alerts for task_reminders where remind_at <= now AND sent_at IS NULL
   After sending, set sent_at = now

3. On task create and update — cancel old reminders for that task, queue new ones

Also implement the reminder API routes:
POST /api/tasks/:id/reminders
DELETE /api/tasks/:id/reminders/:rid
```

---

## PROMPT 5 — Frontend task list
Paste this after backend is complete and tested.

```
Build the frontend Task List screen for the Task Management module.
Reference: docs/modules/tasks-module.md — Frontend Screens section 1.

Requirements:
- Table layout matching the original Excel columns:
  SI No | Project/Division | Start Date | Task Description | Purpose | Assigned By | Status | Priority | End Date | Remarks
- Color-coded status badges (pending=gray, in_progress=blue, done=green, overdue=red)
- Color-coded priority badges (urgent=red, high=orange, medium=amber, low=gray)
- Filter bar: status, priority, assignee, date range, search box
- "New Task" button that opens the task form
- Clicking a row opens task detail view
- Overdue rows highlighted with a red background tint
- Supports Arabic and English (use i18n keys, not hardcoded strings)
- Use the existing design system and component patterns in the codebase
```

---

## PROMPT 6 — Frontend task form
Paste this after the list screen is working.

```
Build the Task Form (create and edit) for the Task Management module.
Reference: docs/modules/tasks-module.md — Frontend Screens section 2.

This form is used for both creating a new task and editing an existing one.

Fields in order (see tasks-module.md for full list):
- Project / Division
- Task Title / Agenda
- Purpose
- Assigned By (auto-filled with current user, read-only)
- Assignee(s) — multi-select from users
- Priority — radio or select
- Status — select
- Start Date — date picker
- Due Date — date picker
- Reminders — dynamic list: user can add multiple reminders, each with a datetime and channel (WhatsApp / in-app)
- Category / Tag
- Remarks — textarea
- Attachments — file upload (S3)

Validate on submit using the same Zod schema from the backend (share from /shared).
Show inline field errors.
On success: close form, refresh task list, show success toast.
```

---

## PROMPT 7 — Export to Excel
Paste this last.

```
Add an Export to Excel button to the Task List screen.

The exported file must match the original spreadsheet format exactly:
Columns: SI NO | Project / Division | Start / Requested Date | Agenda / Task Description | Purpose | Assigned by | Status | Priority | End Date | Remarks

Use the xlsx npm package to generate the file on the frontend from the current filtered task list.
The button should say "Export" and download the file as:
  Pending-Points-[YYYY-MM-DD].xlsx

Apply the same column widths and header styling as the original (purple header row, white rows).
```

---

## TIPS
- After each prompt, review what Claude built before moving to the next
- If something looks wrong, say "stop, revert this and let's discuss" before continuing
- Use /clear between each major prompt to keep context clean
- Run `npm run typecheck` after each backend prompt to catch type errors early
