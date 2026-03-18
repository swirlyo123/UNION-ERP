import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('work_plan_status', ['draft', 'submitted', 'approved']);

  pgm.createTable('work_plans', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    date: {
      type: 'date',
      notNull: true,
    },
    project_name: {
      type: 'varchar(200)',
      notNull: true,
    },
    start_time: {
      type: 'time',
      notNull: true,
      default: '07:00',
    },
    prepared_by: {
      type: 'uuid',
      notNull: true,
      references: '"users"',
      onDelete: 'RESTRICT',
    },
    status: {
      type: 'work_plan_status',
      notNull: true,
      default: 'draft',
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

  pgm.createIndex('work_plans', 'date');
  pgm.createIndex('work_plans', 'prepared_by');
  pgm.createIndex('work_plans', 'status');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('work_plans');
  pgm.dropType('work_plan_status');
}
