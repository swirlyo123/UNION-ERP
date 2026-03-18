import '../config/env';
import { db } from '../config/db';

type TemplateRow = {
  code: string;
  name: string;
  parent_code: null;
  design_type: 'fixed' | 'sliding' | 'louver' | 'door';
  panel_count: number;
  default_width_mm: number;
  default_height_mm: number;
  system: string;
  layout_json: object;
  is_base: true;
};

const TEMPLATES: TemplateRow[] = [
  // ─── DOORS ─────────────────────────────────────────────────────────────────
  {
    code: 'D04', name: 'French Door — Louver 2-Leaf', parent_code: null,
    design_type: 'louver', panel_count: 2,
    default_width_mm: 1600, default_height_mm: 1900, system: 'G55',
    layout_json: { infill: 'louver', opening: 'inward', leaf_count: 2, system: 'G55' },
    is_base: true,
  },
  {
    code: 'D05', name: 'Door — Louver Single Leaf', parent_code: null,
    design_type: 'louver', panel_count: 1,
    default_width_mm: 900, default_height_mm: 1400, system: 'G55',
    layout_json: { infill: 'louver', opening: 'inward', leaf_count: 1, system: 'G55' },
    is_base: true,
  },
  {
    code: 'D06', name: 'Glass Door — Single Leaf (800×2100)', parent_code: null,
    design_type: 'door', panel_count: 1,
    default_width_mm: 800, default_height_mm: 2100, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'inward', leaf_count: 1, has_transom: true, glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'D07', name: 'Glass Door — Single Leaf (1000×2000)', parent_code: null,
    design_type: 'door', panel_count: 1,
    default_width_mm: 1000, default_height_mm: 2000, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'inward', leaf_count: 1, glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'D08', name: 'Glass Door — Single Leaf (1000×2300)', parent_code: null,
    design_type: 'door', panel_count: 1,
    default_width_mm: 1000, default_height_mm: 2300, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'inward', leaf_count: 1, has_transom: true, glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'D09', name: 'Glass Door — Single Leaf (900×2100)', parent_code: null,
    design_type: 'door', panel_count: 1,
    default_width_mm: 900, default_height_mm: 2100, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'inward', leaf_count: 1, glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'D10', name: 'Louver Door — Square (1140×1140)', parent_code: null,
    design_type: 'louver', panel_count: 1,
    default_width_mm: 1140, default_height_mm: 1140, system: 'G55',
    layout_json: { infill: 'louver', opening: 'inward', leaf_count: 1, system: 'G55' },
    is_base: true,
  },
  // ─── WINDOWS ───────────────────────────────────────────────────────────────
  {
    code: 'W01', name: 'Fixed Window — Bay (1400×5600)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 1400, default_height_mm: 5600, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W02', name: 'Fixed Window — Small (600×400)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 600, default_height_mm: 400, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W02A', name: 'Fixed Window — Small (600×1200)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 600, default_height_mm: 1200, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W03', name: 'Sliding Window — Wide (2200×2000)', parent_code: null,
    design_type: 'sliding', panel_count: 2,
    default_width_mm: 2200, default_height_mm: 2000, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'sliding', panel_count: 2, has_flyscreen: true, glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W04', name: 'Fixed Window — Square (1200×1200)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 1200, default_height_mm: 1200, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W05', name: 'Sliding Window — G26 Large (3500×2300)', parent_code: null,
    design_type: 'sliding', panel_count: 2,
    default_width_mm: 3500, default_height_mm: 2300, system: 'G26',
    layout_json: { infill: 'glass_24mm', opening: 'sliding', panel_count: 2, has_flyscreen: true, glazing: '24mm', system: 'G26' },
    is_base: true,
  },
  {
    code: 'W06', name: 'Sliding Window — G26 (2250×2100)', parent_code: null,
    design_type: 'sliding', panel_count: 2,
    default_width_mm: 2250, default_height_mm: 2100, system: 'G26',
    layout_json: { infill: 'glass_24mm', opening: 'sliding', panel_count: 2, has_flyscreen: true, glazing: '24mm', system: 'G26' },
    is_base: true,
  },
  {
    code: 'W07', name: 'Fixed Window — Narrow Tall (400×2100)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 400, default_height_mm: 2100, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W08', name: 'Fixed Window — Tall (600×3200)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 600, default_height_mm: 3200, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W08P', name: "Fixed Window — Tall Variant (600×2000)", parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 600, default_height_mm: 2000, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55', note: "W08' variant" },
    is_base: true,
  },
  {
    code: 'W09', name: 'Fixed Window — Standard (1500×1750)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 1500, default_height_mm: 1750, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
  {
    code: 'W10', name: 'Fixed Window — Standard (600×1200)', parent_code: null,
    design_type: 'fixed', panel_count: 1,
    default_width_mm: 600, default_height_mm: 1200, system: 'G55',
    layout_json: { infill: 'glass_24mm', opening: 'fixed', glazing: '24mm', system: 'G55' },
    is_base: true,
  },
];

async function seedTemplates(): Promise<void> {
  console.log('🔄 Seeding templates...\n');

  await db.query('DELETE FROM templates WHERE is_base = true');

  let inserted = 0;
  for (const t of TEMPLATES) {
    await db.query(
      `INSERT INTO templates
         (code, name, parent_code, design_type, panel_count,
          default_width_mm, default_height_mm, system, layout_json, is_base)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       ON CONFLICT (code) DO UPDATE SET
         name = EXCLUDED.name,
         design_type = EXCLUDED.design_type,
         panel_count = EXCLUDED.panel_count,
         default_width_mm = EXCLUDED.default_width_mm,
         default_height_mm = EXCLUDED.default_height_mm,
         system = EXCLUDED.system,
         layout_json = EXCLUDED.layout_json,
         updated_at = NOW()`,
      [
        t.code, t.name, t.parent_code, t.design_type, t.panel_count,
        t.default_width_mm, t.default_height_mm, t.system,
        JSON.stringify(t.layout_json), t.is_base,
      ],
    );
    inserted++;
  }

  const counts: Record<string, number> = {};
  for (const t of TEMPLATES) counts[t.design_type] = (counts[t.design_type] ?? 0) + 1;

  console.log('✅ TEMPLATE_SEED_SUMMARY');
  console.log('─'.repeat(36));
  console.log(`  Total inserted : ${inserted}`);
  Object.entries(counts).forEach(([k, v]) => console.log(`  ${k.padEnd(10)} : ${v}`));
  console.log('─'.repeat(36));
  console.log('\n🎉 Done.\n');

  await db.end();
}

seedTemplates().catch((err) => {
  console.error('❌ Template seed failed:', err);
  process.exit(1);
});
