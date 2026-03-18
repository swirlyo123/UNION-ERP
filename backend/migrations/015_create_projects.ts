import { MigrationBuilder, ColumnDefinitions } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('projects', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    client_name: {
      type: 'varchar(200)',
      notNull: true,
    },
    project_name: {
      type: 'varchar(200)',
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

  pgm.createTable('project_components', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    project_id: {
      type: 'uuid',
      notNull: true,
      references: '"projects"',
      onDelete: 'CASCADE',
    },
    component_code: {
      type: 'varchar(20)',
      notNull: true,
    },
    quantity: {
      type: 'integer',
      notNull: true,
    },
  });

  pgm.addConstraint('project_components', 'project_components_unique', {
    unique: ['project_id', 'component_code'],
  });

  pgm.createIndex('projects', 'client_name');
  pgm.createIndex('project_components', 'project_id');
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('project_components');
  pgm.dropTable('projects');
}
