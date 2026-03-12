import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('customer_type', ['contractor', 'walk_in', 'architect', 'corporate']);

  pgm.createTable('customers', {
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
    type: {
      type: 'customer_type',
      notNull: true,
    },
    rating: {
      type: 'decimal(3,2)',
      notNull: false,
    },
    notes: {
      type: 'text',
      notNull: false,
    },
    portal_access: {
      type: 'boolean',
      notNull: true,
      default: false,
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

  // Index per database-schema.md
  pgm.createIndex('customers', 'phone');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('customers');
  pgm.dropType('customer_type');
}
