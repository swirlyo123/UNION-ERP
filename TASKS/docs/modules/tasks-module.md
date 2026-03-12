# Task Management Module — Spec

Reference: Real pending points spreadsheet used by Union World Aluminium (Askar Factory).
This module replaces the manual Excel file currently used by the team.

---

## Purpose
Replace the "Pending Points" Excel sheet (shared via WhatsApp) with a proper tracked,
reminder-driven task system accessible by Admin and Managers.

---

## Database Tables

### tasks
| Column            | Type              | Notes                                              |
|-------------------|-------------------|----------------------------------------------------|
| id                | UUID PK           |                                                    |
| serial_no         | SERIAL            | Auto-increment display number (SI NO)              |
| project_division  | VARCHAR(100)      | e.g. UWA, factory name, or department              |
| title             | TEXT              | Agenda / Task Description                          |
| purpose           | TEXT              | Why this task exists                               |
| assigned_by       | UUID FK → users   | Who created/assigned it                            |
| assignee_ids      | UUID[]            | Who is responsible (can be multiple)               |
| status            | ENUM              | pending, in_progress, done, overdue, cancelled     |
| priority          | ENUM              | low, medium, high, urgent                          |
| start_date        | DATE              | Start / Requested Date                             |
| due_date          | DATE              | End Date                                           |
| remarks           | TEXT              | Notes, follow-up actions required                  |
| attachments       | TEXT[]            | S3 URLs                                            |
| linked_job_id     | UUID FK NULL      | Optional link to a job order                       |
| category          | VARCHAR(100)      | Tag/grouping (e.g. HR, Procurement, Maintenance)   |
| is_recurring      | BOOLEAN           | Default false                                      |
| recurrence_rule   | VARCHAR(100)      | e.g. WEEKLY, MONTHLY (if recurring)                |
| created_at        | TIMESTAMPTZ       |                                                    |
| updated_at        | TIMESTAMPTZ       |                                                    |

### task_reminders
| Column      | Type         | Notes                                              |
|-------------|--------------|----------------------------------------------------|
| id          | UUID PK      |                                                    |
| task_id     | UUID FK      |                                                    |
| remind_at   | TIMESTAMPTZ  | When to fire the reminder                          |
| channel     | ENUM         | whatsapp, in_app, email                            |
| sent_at     | TIMESTAMPTZ  | NULL until fired                                   |
| created_at  | TIMESTAMPTZ  |                                                    |

### task_comments
| Column      | Type         | Notes                                              |
|-------------|--------------|----------------------------------------------------|
| id          | UUID PK      |                                                    |
| task_id     | UUID FK      |                                                    |
| user_id     | UUID FK      |                                                    |
| body        | TEXT         |                                                    |
| attachments | TEXT[]       | S3 URLs                                            |
| created_at  | TIMESTAMPTZ  |                                                    |

---

## Status Flow
pending → in_progress → done
Any task where due_date < TODAY and status != done → auto-set to overdue (nightly BullMQ job)

---

## API Routes (Backend)

| Method | Route                        | Description                        | Role         |
|--------|------------------------------|------------------------------------|--------------|
| POST   | /api/tasks                   | Create task                        | Admin, Mgr   |
| GET    | /api/tasks                   | List all tasks (with filters)      | Admin, Mgr   |
| GET    | /api/tasks/my                | Tasks assigned to me               | All          |
| GET    | /api/tasks/:id               | Get single task                    | Admin, Mgr   |
| PATCH  | /api/tasks/:id               | Update task fields                 | Admin, Mgr   |
| PATCH  | /api/tasks/:id/status        | Change status only                 | All          |
| DELETE | /api/tasks/:id               | Delete task                        | Admin only   |
| POST   | /api/tasks/:id/comments      | Add a comment/remark               | All          |
| GET    | /api/tasks/:id/comments      | Get comment thread                 | All          |
| POST   | /api/tasks/:id/reminders     | Add a reminder                     | Admin, Mgr   |
| DELETE | /api/tasks/:id/reminders/:rid| Remove a reminder                  | Admin, Mgr   |

---

## Filter Parameters (GET /api/tasks)
- status (pending | in_progress | done | overdue | cancelled)
- priority (low | medium | high | urgent)
- assigned_by (user UUID)
- assignee_id (user UUID)
- project_division (string)
- start_date_from / start_date_to
- due_date_from / due_date_to
- search (text search on title + purpose)
- page / limit (pagination)

---

## Frontend Screens

### 1. Task List (main view)
- Table layout matching the Excel: SI No, Project/Division, Start Date, Task, Purpose, Assigned By, Status, Priority, End Date, Remarks
- Color-coded status badges: pending=gray, in_progress=blue, done=green, overdue=red
- Color-coded priority badges: high+urgent=red/orange, medium=amber, low=gray
- Filters bar: status, priority, assignee, date range, search
- Export to Excel button (generates same format as the original spreadsheet)
- "New Task" button → opens form

### 2. Task Form (create / edit)
Fields in order:
- Project / Division (text input or dropdown of company divisions)
- Task Title / Agenda (textarea)
- Purpose (textarea)
- Assigned By (current user, auto-filled)
- Assignee(s) (multi-select from users list)
- Priority (Low / Medium / High / Urgent)
- Status (Pending / In Progress / Done / Cancelled)
- Start Date (date picker)
- Due Date / End Date (date picker)
- Reminders (add multiple: "1 day before", "on due date", custom datetime)
- Category / Tag (optional)
- Linked Job Order (optional search + select)
- Remarks (rich text or textarea)
- Attachments (file upload)

### 3. Task Detail View
- All fields displayed
- Comments/remarks thread below (like a chat)
- Reminder list with status (sent / pending)
- Edit button (opens same form pre-filled)
- Status change button (quick update)
- Audit trail: who changed what and when

### 4. My Tasks View
- Same table but filtered to current user's assigned tasks
- Sorted by due date ascending (most urgent first)
- Overdue tasks highlighted in red row

---

## Automation / BullMQ Jobs
1. **Overdue checker** — runs daily at 8am Bahrain time (UTC+3). Sets status=overdue for all tasks where due_date < today and status IN (pending, in_progress).
2. **Reminder sender** — runs every 15 minutes. Sends WhatsApp/in-app for all task_reminders where remind_at <= now and sent_at IS NULL.
3. **On task create/update** — cancel old reminders for that task, queue new ones based on reminder settings.

---

## Zod Validation Schema (for reference)
```typescript
const createTaskSchema = z.object({
  project_division: z.string().min(1).max(100),
  title: z.string().min(1),
  purpose: z.string().optional(),
  assignee_ids: z.array(z.string().uuid()).min(1),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  status: z.enum(['pending', 'in_progress', 'done', 'cancelled']).default('pending'),
  start_date: z.string().date(),
  due_date: z.string().date(),
  remarks: z.string().optional(),
  category: z.string().optional(),
  linked_job_id: z.string().uuid().optional(),
  reminders: z.array(z.object({
    remind_at: z.string().datetime(),
    channel: z.enum(['whatsapp', 'in_app', 'email']),
  })).optional(),
});
```

---

## Export Format (Excel)
Must match original spreadsheet columns exactly:
SI NO | Project / Division | Start / Requested Date | Agenda / Task Description | Purpose | Assigned by | Status | Priority | End Date | Remarks
