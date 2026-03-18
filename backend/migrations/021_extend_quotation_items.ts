import { MigrationBuilder } from 'node-pg-migrate';

export const up = (pgm: MigrationBuilder): void => {
  pgm.addColumn('quotation_items', {
    saved_item_id: {
      type: 'uuid',
      notNull: false,
      references: 'items(id)',
      onDelete: 'SET NULL',
    },
  });
};

export const down = (pgm: MigrationBuilder): void => {
  pgm.dropColumn('quotation_items', 'saved_item_id');
};
