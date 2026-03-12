import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  // Enable pgcrypto for gen_random_uuid()
  pgm.createExtension('pgcrypto', { ifNotExists: true });

  pgm.createType('user_role', ['admin', 'manager', 'worker', 'accountant']);
  pgm.createType('language_pref', ['en', 'ar']);

  pgm.createTable('users', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    name: {
      type: 'varchar(100)',
      notNull: true,
    },
    phone: {
      type: 'varchar(20)',
      notNull: true,
      unique: true,
    },
    email: {
      type: 'varchar(100)',
      notNull: false,
    },
    role: {
      type: 'user_role',
      notNull: true,
    },
    language_pref: {
      type: 'language_pref',
      notNull: true,
      default: 'en',
    },
    is_active: {
      type: 'boolean',
      notNull: true,
      default: true,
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

  pgm.createIndex('users', 'phone');
  pgm.createIndex('users', 'role');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('users');
  pgm.dropType('language_pref');
  pgm.dropType('user_role');
}
