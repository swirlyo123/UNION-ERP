import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('custom_items', {
    id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
    name: { type: 'varchar(200)', notNull: true },
    description: { type: 'text', notNull: false },
    rate_fils: { type: 'integer', notNull: true, default: 0 },
    unit: { type: 'varchar(20)', notNull: true, default: 'pcs' },
    is_active: { type: 'boolean', notNull: true, default: true },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
  });

  pgm.createIndex('custom_items', 'name');
  pgm.createIndex('custom_items', 'is_active');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('custom_items');
}
