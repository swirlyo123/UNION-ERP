import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('task_priority', ['urgent', 'high', 'medium', 'low']);
  pgm.createType('task_status', ['pending', 'in_progress', 'done', 'overdue']);

  pgm.createTable('tasks', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    title: {
      type: 'varchar(255)',
      notNull: true,
    },
    description: {
      type: 'text',
      notNull: false,
    },
    purpose: {
      type: 'text',
      notNull: false,
    },
    project_division: {
      type: 'varchar(100)',
      notNull: false,
    },
    category: {
      type: 'varchar(100)',
      notNull: false,
    },
    priority: {
      type: 'task_priority',
      notNull: true,
      default: 'medium',
    },
    status: {
      type: 'task_status',
      notNull: true,
      default: 'pending',
    },
    assigned_by: {
      type: 'uuid',
      notNull: true,
      references: '"users"',
      onDelete: 'RESTRICT',
    },
    start_date: {
      type: 'date',
      notNull: false,
    },
    due_date: {
      type: 'date',
      notNull: false,
    },
    remarks: {
      type: 'text',
      notNull: false,
    },
    attachments: {
      type: 'text[]',
      notNull: false,
      default: pgm.func("'{}'::text[]"),
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.createIndex('tasks', ['status', 'due_date']);
  pgm.createIndex('tasks', 'assigned_by');
  pgm.createIndex('tasks', 'due_date');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('tasks');
  pgm.dropType('task_status');
  pgm.dropType('task_priority');
}
