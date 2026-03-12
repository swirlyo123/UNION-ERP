import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('task_assignees', {
    task_id: {
      type: 'uuid',
      notNull: true,
      references: '"tasks"',
      onDelete: 'CASCADE',
    },
    user_id: {
      type: 'uuid',
      notNull: true,
      references: '"users"',
      onDelete: 'CASCADE',
    },
  });

  pgm.addConstraint('task_assignees', 'task_assignees_pkey', 'PRIMARY KEY (task_id, user_id)');
  pgm.createIndex('task_assignees', 'user_id');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('task_assignees');
}
