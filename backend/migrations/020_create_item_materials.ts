import { MigrationBuilder } from 'node-pg-migrate';

export const up = (pgm: MigrationBuilder): void => {
  pgm.createTable('item_materials', {
    id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
    item_id: {
      type: 'uuid',
      notNull: true,
      references: 'items(id)',
      onDelete: 'CASCADE',
    },
    material_code: { type: 'varchar(20)', notNull: true },
    quantity: { type: 'numeric(10,4)', notNull: true, default: 1 },
    unit_rate_fils: { type: 'integer', notNull: true, default: 0 },
    total_cost_fils: { type: 'integer', notNull: true, default: 0 },
  });
  pgm.createIndex('item_materials', 'item_id');
  pgm.addConstraint('item_materials', 'item_materials_item_material_unique', 'UNIQUE (item_id, material_code)');
};

export const down = (pgm: MigrationBuilder): void => {
  pgm.dropTable('item_materials');
};
