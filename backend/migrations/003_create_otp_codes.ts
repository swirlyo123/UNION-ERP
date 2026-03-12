import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

/**
 * otp_codes is a DB-level fallback for OTP storage.
 * Primary OTP storage is Redis (via otpRepository). This table is used
 * in environments where Redis is unavailable, and for audit/compliance.
 */
export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('otp_codes', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    phone: {
      type: 'varchar(20)',
      notNull: true,
    },
    code: {
      type: 'varchar(6)',
      notNull: true,
    },
    expires_at: {
      type: 'timestamptz',
      notNull: true,
    },
    used: {
      type: 'boolean',
      notNull: true,
      default: false,
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.createIndex('otp_codes', ['phone', 'used']);
  pgm.createIndex('otp_codes', 'expires_at');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('otp_codes');
}
