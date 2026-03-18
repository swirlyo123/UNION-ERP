import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('eod_row_status', ['done', 'partial', 'not_done']);

  pgm.createTable('work_plan_rows', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    work_plan_id: {
      type: 'uuid',
      notNull: true,
      references: '"work_plans"',
      onDelete: 'CASCADE',
    },
    row_number: {
      type: 'integer',
      notNull: true,
    },
    mark: {
      type: 'varchar(100)',
      notNull: false,
    },
    villas_target: {
      type: 'integer',
      notNull: false,
    },
    item_description: {
      type: 'varchar(255)',
      notNull: true,
    },
    work_sequence: {
      type: 'varchar(255)',
      notNull: false,
    },
    has_cutting: {
      type: 'boolean',
      notNull: true,
      default: false,
    },
    has_milling: {
      type: 'boolean',
      notNull: true,
      default: false,
    },
    fabrication_qty: {
      type: 'varchar(50)',
      notNull: false,
    },
    has_louver_fixing: {
      type: 'boolean',
      notNull: true,
      default: false,
    },
    planned_qty: {
      type: 'varchar(50)',
      notNull: false,
    },
    scheduled_time: {
      type: 'time',
      notNull: false,
    },
    actual_output: {
      type: 'varchar(50)',
      notNull: false,
    },
    eod_status: {
      type: 'eod_row_status',
      notNull: false,
    },
    pushed_to_date: {
      type: 'date',
      notNull: false,
    },
    remarks: {
      type: 'text',
      notNull: false,
    },
    assigned_to: {
      type: 'uuid',
      notNull: false,
      references: '"users"',
      onDelete: 'SET NULL',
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

  pgm.createIndex('work_plan_rows', 'work_plan_id');
  pgm.createIndex('work_plan_rows', ['work_plan_id', 'row_number']);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('work_plan_rows');
  pgm.dropType('eod_row_status');
}
