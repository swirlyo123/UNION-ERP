import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('quotation_items', {
    id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
    project_id: {
      type: 'uuid',
      notNull: true,
      references: '"projects"',
      onDelete: 'CASCADE',
    },
    // 'template' | 'custom'
    item_type: { type: 'varchar(10)', notNull: true },
    // Template fields
    template_id: { type: 'uuid', notNull: false, references: '"templates"', onDelete: 'SET NULL' },
    width_mm: { type: 'integer', notNull: false },
    height_mm: { type: 'integer', notNull: false },
    // Custom item fields — snapshot at creation time
    custom_item_id: { type: 'uuid', notNull: false, references: '"custom_items"', onDelete: 'SET NULL' },
    custom_name: { type: 'varchar(200)', notNull: false },
    custom_rate_fils: { type: 'integer', notNull: false },
    // Common
    quantity: { type: 'integer', notNull: true },
    sort_order: { type: 'integer', notNull: true, default: 0 },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
  });

  pgm.createIndex('quotation_items', 'project_id');
  pgm.createIndex('quotation_items', 'template_id');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('quotation_items');
}
