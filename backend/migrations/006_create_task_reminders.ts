import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('reminder_channel', ['whatsapp', 'email', 'sms']);

  pgm.createTable('task_reminders', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    task_id: {
      type: 'uuid',
      notNull: true,
      references: '"tasks"',
      onDelete: 'CASCADE',
    },
    remind_at: {
      type: 'timestamptz',
      notNull: true,
    },
    channel: {
      type: 'reminder_channel',
      notNull: true,
      default: 'whatsapp',
    },
    sent_at: {
      type: 'timestamptz',
      notNull: false,
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.createIndex('task_reminders', 'task_id');
  // Composite index for the reminder-sender job: unsent reminders due now
  pgm.createIndex('task_reminders', ['remind_at', 'sent_at']);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('task_reminders');
  pgm.dropType('reminder_channel');
}
