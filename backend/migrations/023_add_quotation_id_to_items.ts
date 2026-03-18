import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.addColumn('quotation_items', {
    quotation_id: {
      type: 'uuid',
      notNull: false,
      references: '"quotations"',
      onDelete: 'CASCADE',
    },
  });
  pgm.createIndex('quotation_items', 'quotation_id');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropColumn('quotation_items', 'quotation_id');
}
