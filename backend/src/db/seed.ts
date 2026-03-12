/**
 * Dev seed: creates a default admin user for local development.
 * Run: npm run seed
 */
import '../config/env';
import { db } from '../config/db';
import { UserRole, LanguagePref } from '@erp/shared';

async function seed() {
  console.log('Seeding database...');

  // Admin user
  await db.query(
    `INSERT INTO users (id, name, phone, email, role, language_pref, is_active)
     VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, true)
     ON CONFLICT (phone) DO NOTHING`,
    ['Admin User', '+97300000000', 'admin@aluminiumwood.bh', UserRole.Admin, LanguagePref.En],
  );

  console.log('Seed complete. Admin phone: +97300000000');
  await db.end();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
