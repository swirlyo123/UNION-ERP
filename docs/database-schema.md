# Database Schema — AluminiumWood ERP

Using PostgreSQL. All tables use UUID primary keys. Timestamps: `created_at`, `updated_at` on every table.
Currency stored as integers (fils = 1/1000 BHD). Dates stored as UTC timestamptz.

---

## Core Tables

### users
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| name           | VARCHAR(100) |                                    |
| phone          | VARCHAR(20)  | Used for OTP auth                  |
| email          | VARCHAR(100) | Nullable                           |
| role           | ENUM         | admin, manager, worker, accountant |
| language_pref  | ENUM         | en, ar                             |
| is_active      | BOOLEAN      |                                    |

### customers
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| name           | VARCHAR(100) |                                    |
| phone          | VARCHAR(20) UNIQUE |                             |
| email          | VARCHAR(100) |                                    |
| type           | ENUM         | contractor, walk_in, architect, corporate |
| rating         | DECIMAL(3,2) | Auto-calculated                    |
| notes          | TEXT         |                                    |
| portal_access  | BOOLEAN      | For client portal                  |

### quotes
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| customer_id    | UUID FK      |                                    |
| version        | INTEGER      | Starts at 1                        |
| parent_id      | UUID FK NULL | Points to previous version         |
| status         | ENUM         | draft, sent, viewed, approved, rejected, expired |
| currency       | VARCHAR(3)   | BHD, USD, etc.                     |
| exchange_rate  | DECIMAL(10,4)| Rate at time of creation           |
| subtotal_fils  | BIGINT       | Before tax/discount                |
| discount_fils  | BIGINT       |                                    |
| tax_fils       | BIGINT       | 10% VAT                            |
| total_fils     | BIGINT       | Final amount                       |
| labour_fils    | BIGINT       | Separate labour total              |
| expires_at     | TIMESTAMPTZ  |                                    |
| notes          | TEXT         |                                    |

### quote_items
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| quote_id       | UUID FK      |                                    |
| material_id    | UUID FK NULL |                                    |
| description    | TEXT         |                                    |
| width_mm       | INTEGER      |                                    |
| height_mm      | INTEGER      |                                    |
| quantity       | DECIMAL(10,3)|                                    |
| unit_price_fils| BIGINT       |                                    |
| total_fils     | BIGINT       |                                    |

### job_orders
| Column           | Type         | Notes                            |
|------------------|--------------|----------------------------------|
| id               | UUID PK      |                                  |
| quote_id         | UUID FK      |                                  |
| customer_id      | UUID FK      |                                  |
| status           | ENUM         | cutting, assembly, polish, qa, dispatch, installed |
| assigned_supervisor | UUID FK  |                                  |
| estimated_days   | INTEGER      |                                  |
| started_at       | TIMESTAMPTZ  |                                  |
| completed_at     | TIMESTAMPTZ  |                                  |
| notes            | TEXT         |                                  |

### job_stages
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| job_id         | UUID FK      |                                    |
| stage          | ENUM         | cutting, assembly, polish, qa, dispatch |
| status         | ENUM         | pending, in_progress, complete     |
| completed_by   | UUID FK      | user who completed it              |
| completed_at   | TIMESTAMPTZ  |                                    |
| photos         | TEXT[]       | S3 URLs                            |
| notes          | TEXT         |                                    |

### materials
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| name           | VARCHAR(100) |                                    |
| name_ar        | VARCHAR(100) | Arabic name                        |
| category       | ENUM         | aluminium, wood, accessory, glass  |
| unit           | VARCHAR(20)  | sqm, kg, piece, meter             |
| unit_price_fils| BIGINT       | Current price                      |
| stock_qty      | DECIMAL(10,3)|                                    |
| reorder_level  | DECIMAL(10,3)|                                    |
| barcode        | VARCHAR(100) UNIQUE |                             |
| supplier_id    | UUID FK      |                                    |

### inventory_movements
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| material_id    | UUID FK      |                                    |
| movement_type  | ENUM         | in, out, adjustment, waste         |
| qty            | DECIMAL(10,3)|                                    |
| job_id         | UUID FK NULL | If linked to a job                 |
| reference      | VARCHAR(100) | PO number, supplier invoice, etc.  |
| performed_by   | UUID FK      |                                    |

### suppliers
| Column           | Type         | Notes                            |
|------------------|--------------|----------------------------------|
| id               | UUID PK      |                                  |
| name             | VARCHAR(100) |                                  |
| contact_phone    | VARCHAR(20)  |                                  |
| trade_license    | VARCHAR(100) |                                  |
| license_expiry   | DATE         | Alert 30 days before             |
| documents        | TEXT[]       | S3 URLs                          |

### workers (extends users)
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| user_id        | UUID FK PK   |                                    |
| wage_type      | ENUM         | daily, project                     |
| daily_rate_fils| BIGINT       |                                    |
| attendance_method | ENUM      | face_scan, qr_code                 |

### invoices
| Column         | Type         | Notes                              |
|----------------|--------------|------------------------------------|
| id             | UUID PK      |                                    |
| job_id         | UUID FK      |                                    |
| customer_id    | UUID FK      |                                    |
| invoice_number | VARCHAR(20) UNIQUE |                             |
| type           | ENUM         | advance, mid, completion           |
| amount_fils    | BIGINT       |                                    |
| tax_fils       | BIGINT       |                                    |
| status         | ENUM         | pending, paid, overdue, cancelled  |
| due_date       | DATE         |                                    |
| paid_at        | TIMESTAMPTZ  |                                    |

### tasks
| Column           | Type          | Notes                                      |
|------------------|---------------|--------------------------------------------|
| id               | UUID PK       |                                            |
| title            | VARCHAR(255)  | Task description / agenda                  |
| description      | TEXT          | Full details                               |
| purpose          | TEXT          | Why this task exists                       |
| project_division | VARCHAR(100)  | Project name or division                   |
| category         | VARCHAR(100)  | Optional category tag                      |
| priority         | ENUM          | urgent, high, medium, low                  |
| status           | ENUM          | pending, in_progress, done, overdue        |
| assigned_by      | UUID FK       | users.id — who created/assigned            |
| start_date       | DATE          | Nullable                                   |
| due_date         | DATE          | Nullable                                   |
| remarks          | TEXT          | Free text notes                            |
| attachments      | TEXT[]        | S3 URLs                                    |
| created_at       | TIMESTAMPTZ   |                                            |
| updated_at       | TIMESTAMPTZ   |                                            |

### task_assignees
| Column   | Type    | Notes             |
|----------|---------|-------------------|
| task_id  | UUID FK | tasks.id          |
| user_id  | UUID FK | users.id          |
| PRIMARY KEY (task_id, user_id) | | |

### task_reminders
| Column    | Type        | Notes                              |
|-----------|-------------|------------------------------------|
| id        | UUID PK     |                                    |
| task_id   | UUID FK     | tasks.id                           |
| remind_at | TIMESTAMPTZ | When to fire                       |
| channel   | ENUM        | whatsapp, email, sms               |
| sent_at   | TIMESTAMPTZ | NULL until sent                    |
| created_at| TIMESTAMPTZ |                                    |

### task_comments
| Column     | Type        | Notes     |
|------------|-------------|-----------|
| id         | UUID PK     |           |
| task_id    | UUID FK     | tasks.id  |
| user_id    | UUID FK     | users.id  |
| content    | TEXT        |           |
| created_at | TIMESTAMPTZ |           |

---

## Indexes to create
- customers(phone)
- quotes(customer_id, status)
- job_orders(status, assigned_supervisor)
- materials(barcode), materials(category)
- inventory_movements(material_id, created_at)
- invoices(status, due_date)
- tasks(status, due_date)
- tasks(assigned_by)
- task_assignees(user_id)
- task_reminders(remind_at, sent_at) — for reminder sender job
- task_comments(task_id)

## Notes
- Add new tables: update this doc first, then generate migration
- JSONB used for flexible product configurations in quote_items (future)
- Full-text search on customers and materials using PostgreSQL tsvector (add later)
