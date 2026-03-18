import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('component_bom_lines', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    component_code: {
      type: 'varchar(20)',
      notNull: true,
    },
    material_code: {
      type: 'varchar(50)',
      notNull: true,
    },
    role: {
      type: 'varchar(50)',
      notNull: true,
    },
    confidence: {
      type: 'varchar(10)',
      notNull: true,
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.addConstraint('component_bom_lines', 'component_bom_lines_unique', {
    unique: ['component_code', 'material_code'],
  });

  pgm.createIndex('component_bom_lines', 'component_code');
  pgm.createIndex('component_bom_lines', 'material_code');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('component_bom_lines');
}
