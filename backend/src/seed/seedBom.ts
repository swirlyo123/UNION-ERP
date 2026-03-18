import '../config/env';
import { db } from '../config/db';
import bomLines from './bom.json';

type BomLine = {
  component_code: string;
  material_code: string;
  role: string;
  confidence: string;
};

async function seedBom(): Promise<void> {
  console.log('🌱 Seeding component BOM lines...\n');

  let inserted = 0;
  let skipped = 0;

  for (const line of bomLines as BomLine[]) {
    const result = await db.query<{ id: string }>(
      `INSERT INTO component_bom_lines (component_code, material_code, role, confidence)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (component_code, material_code) DO NOTHING
       RETURNING id`,
      [line.component_code, line.material_code, line.role, line.confidence],
    );

    if (result.rowCount && result.rowCount > 0) {
      inserted++;
    } else {
      skipped++;
    }
  }

  const components = [...new Set((bomLines as BomLine[]).map((l) => l.component_code))];

  console.log(`✅ ${inserted} BOM lines inserted`);
  if (skipped > 0) console.log(`⏭️  ${skipped} already existed (skipped)`);
  console.log(`📦 Components seeded: ${components.sort().join(', ')}`);
  console.log('\n🎉 BOM seed complete!\n');

  await db.end();
}

seedBom().catch((err) => {
  console.error('❌ BOM seed failed:', err);
  process.exit(1);
});
