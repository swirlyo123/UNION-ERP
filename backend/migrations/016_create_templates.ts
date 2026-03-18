import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('templates', {
    id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
    code: { type: 'varchar(20)', notNull: true },
    name: { type: 'varchar(200)', notNull: true },
    parent_code: { type: 'varchar(20)', notNull: false },
    // design_type: fixed | sliding | louver | door
    design_type: { type: 'varchar(20)', notNull: true },
    panel_count: { type: 'integer', notNull: true, default: 1 },
    default_width_mm: { type: 'integer', notNull: true },
    default_height_mm: { type: 'integer', notNull: true },
    system: { type: 'varchar(10)', notNull: false },
    layout_json: { type: 'jsonb', notNull: false },
    is_base: { type: 'boolean', notNull: true, default: false },
    is_active: { type: 'boolean', notNull: true, default: true },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
    updated_at: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
  });

  pgm.addConstraint('templates', 'templates_code_key', { unique: ['code'] });
  pgm.createIndex('templates', 'design_type');
  pgm.createIndex('templates', 'is_base');
  pgm.createIndex('templates', 'parent_code');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('templates');
}
