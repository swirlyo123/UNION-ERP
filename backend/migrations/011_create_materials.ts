import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('material_category', ['aluminium', 'wood', 'accessory', 'glass']);
  pgm.createType('material_unit', ['m', 'pcs', 'm2', 'kg', 'ltr', 'set']);
  pgm.createType('stock_movement_type', ['in', 'out', 'adjustment', 'waste']);

  pgm.createTable('materials', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    code: {
      type: 'varchar(50)',
      notNull: true,
      unique: true,
    },
    name: {
      type: 'varchar(200)',
      notNull: true,
    },
    category: {
      type: 'material_category',
      notNull: true,
    },
    unit: {
      type: 'material_unit',
      notNull: true,
    },
    // Rate stored in fils (BHD × 1000). e.g. BHD 1.500 = 1500 fils
    rate_fils: {
      type: 'integer',
      notNull: true,
      default: 0,
    },
    stock_qty: {
      type: 'numeric(12,3)',
      notNull: true,
      default: 0,
    },
    // Aluminium-specific: bar length in metres (e.g. 6.0 or 6.4)
    bar_length_m: {
      type: 'numeric(5,2)',
      notNull: false,
    },
    // Aluminium-specific: weight in grams per metre
    weight_gm: {
      type: 'numeric(10,3)',
      notNull: false,
    },
    notes: {
      type: 'text',
      notNull: false,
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

  pgm.createIndex('materials', 'code');
  pgm.createIndex('materials', 'category');
  pgm.createIndex('materials', 'is_active');

  // Stock movement ledger — every change to stock_qty is recorded here
  pgm.createTable('stock_movements', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    material_id: {
      type: 'uuid',
      notNull: true,
      references: '"materials"',
      onDelete: 'RESTRICT',
    },
    movement_type: {
      type: 'stock_movement_type',
      notNull: true,
    },
    qty_change: {
      type: 'numeric(12,3)',
      notNull: true,
    },
    qty_before: {
      type: 'numeric(12,3)',
      notNull: true,
    },
    qty_after: {
      type: 'numeric(12,3)',
      notNull: true,
    },
    reason: {
      type: 'text',
      notNull: true,
    },
    reference_id: {
      type: 'uuid',
      notNull: false,
      comment: 'Optional FK to job order, purchase order, etc.',
    },
    created_by: {
      type: 'uuid',
      notNull: true,
      references: '"users"',
      onDelete: 'RESTRICT',
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.createIndex('stock_movements', 'material_id');
  pgm.createIndex('stock_movements', 'created_at');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('stock_movements');
  pgm.dropTable('materials');
  pgm.dropType('stock_movement_type');
  pgm.dropType('material_unit');
  pgm.dropType('material_category');
}
