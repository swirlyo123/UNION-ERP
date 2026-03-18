import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('approval_role', ['preparer', 'supervisor', 'manager', 'hr']);
  pgm.createType('approval_status', ['pending', 'signed']);

  pgm.createTable('work_plan_approvals', {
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
    approver_role: {
      type: 'approval_role',
      notNull: true,
    },
    approver_name: {
      type: 'varchar(200)',
      notNull: true,
    },
    approver_id: {
      type: 'uuid',
      notNull: false,
      references: '"users"',
      onDelete: 'SET NULL',
    },
    status: {
      type: 'approval_status',
      notNull: true,
      default: 'pending',
    },
    signed_at: {
      type: 'timestamptz',
      notNull: false,
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.createIndex('work_plan_approvals', 'work_plan_id');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('work_plan_approvals');
  pgm.dropType('approval_status');
  pgm.dropType('approval_role');
}
