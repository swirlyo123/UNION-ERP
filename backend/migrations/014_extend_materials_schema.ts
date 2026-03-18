import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  // Extend material_category enum
  pgm.addTypeValue('material_category', 'consumable');

  // Extend material_unit enum
  pgm.addTypeValue('material_unit', 'bar');
  pgm.addTypeValue('material_unit', 'pair');
  pgm.addTypeValue('material_unit', 'mtr');
  pgm.addTypeValue('material_unit', 'nos');
  pgm.addTypeValue('material_unit', 'roll');

  // Add rate_source_flag column to materials
  pgm.addColumn('materials', {
    rate_source_flag: {
      type: 'varchar(20)',
      notNull: false,
      default: null,
    },
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropColumn('materials', 'rate_source_flag');
  // Note: PostgreSQL does not support removing enum values.
  // Enum additions are irreversible without recreating the type.
}
