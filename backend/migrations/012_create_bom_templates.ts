import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('bom_templates', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    // Villa type code — D1, D2, D3, D4, D5 (extendable via varchar, not enum)
    villa_type: {
      type: 'varchar(20)',
      notNull: true,
    },
    material_id: {
      type: 'uuid',
      notNull: true,
      references: '"materials"',
      onDelete: 'RESTRICT',
    },
    qty_per_villa: {
      type: 'numeric(12,3)',
      notNull: true,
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

  // Each material can appear only once per villa type
  pgm.addConstraint('bom_templates', 'bom_templates_villa_material_unique', {
    unique: ['villa_type', 'material_id'],
  });

  pgm.createIndex('bom_templates', 'villa_type');
  pgm.createIndex('bom_templates', 'material_id');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('bom_templates');
}
