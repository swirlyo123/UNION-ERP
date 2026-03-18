import '../config/env';
import { db } from '../config/db';

type MaterialRow = {
  code: string;
  name: string;
  category: 'aluminium' | 'accessory' | 'consumable' | 'glass';
  unit: 'bar' | 'pcs' | 'pair' | 'm2' | 'kg' | 'mtr' | 'nos' | 'roll';
  rate_fils: number;
  bar_length_m: number | null;
  weight_gm: number | null;
  rate_source_flag: string | null;
};

// rate_fils = round(unit_rate_bhd × 1000)
const MATERIALS: MaterialRow[] = [
  // ─────────────────────────────────────────────────────────
  // ALUMINIUM PROFILES (30)
  // ─────────────────────────────────────────────────────────
  { code: 'E1201', name: 'L Frame Bar', category: 'aluminium', unit: 'bar', rate_fils: 8040, bar_length_m: 6.0, weight_gm: 840, rate_source_flag: null },
  { code: 'E1200', name: 'L Frame Bar (Heavy)', category: 'aluminium', unit: 'bar', rate_fils: 8290, bar_length_m: 6.0, weight_gm: 896, rate_source_flag: null },
  { code: 'E1208', name: 'L Frame Door Bar', category: 'aluminium', unit: 'bar', rate_fils: 10860, bar_length_m: 6.4, weight_gm: 1064, rate_source_flag: null },
  { code: 'E1222', name: 'Transom 44.7mm Bar', category: 'aluminium', unit: 'bar', rate_fils: 11940, bar_length_m: 6.0, weight_gm: 1340, rate_source_flag: null },
  { code: 'E1224', name: 'Door Skirting 39.7mm Bar', category: 'aluminium', unit: 'bar', rate_fils: 16540, bar_length_m: 6.0, weight_gm: 1728, rate_source_flag: null },
  { code: 'E1250', name: 'Transom Bar', category: 'aluminium', unit: 'bar', rate_fils: 8540, bar_length_m: 6.0, weight_gm: 967, rate_source_flag: null },
  { code: 'E1230', name: 'Window Sash Bar', category: 'aluminium', unit: 'bar', rate_fils: 9180, bar_length_m: 6.0, weight_gm: 959, rate_source_flag: null },
  { code: 'E1237', name: 'Door Sash Inside Opening Bar', category: 'aluminium', unit: 'bar', rate_fils: 11170, bar_length_m: 6.4, weight_gm: 1094, rate_source_flag: null },
  { code: 'E1238', name: 'Door Sash Outside Opening Bar', category: 'aluminium', unit: 'bar', rate_fils: 11190, bar_length_m: 6.4, weight_gm: 1096, rate_source_flag: null },
  { code: 'E1412', name: 'Glazing Bead Bar (Type A)', category: 'aluminium', unit: 'bar', rate_fils: 2040, bar_length_m: 6.0, weight_gm: 213, rate_source_flag: null },
  { code: 'E1413', name: 'Glazing Bead Bar (Type B)', category: 'aluminium', unit: 'bar', rate_fils: 1760, bar_length_m: 6.0, weight_gm: 184, rate_source_flag: null },
  { code: 'E1414', name: 'Glazing Bead Bar (Type C)', category: 'aluminium', unit: 'bar', rate_fils: 1630, bar_length_m: 6.0, weight_gm: 170, rate_source_flag: null },
  { code: 'E2060', name: 'All Round Frame Bar', category: 'aluminium', unit: 'bar', rate_fils: 17620, bar_length_m: 6.0, weight_gm: 1890, rate_source_flag: null },
  { code: 'E2043', name: 'All Round Fly Screen Bar', category: 'aluminium', unit: 'bar', rate_fils: 4320, bar_length_m: 6.0, weight_gm: 451, rate_source_flag: null },
  { code: 'E2080', name: 'Cover Joint Casing Bar', category: 'aluminium', unit: 'bar', rate_fils: 7990, bar_length_m: 6.0, weight_gm: 832, rate_source_flag: null },
  { code: 'E2081', name: 'Bottom Sash 24mm Bar', category: 'aluminium', unit: 'bar', rate_fils: 7340, bar_length_m: 6.0, weight_gm: 691, rate_source_flag: null },
  { code: 'E2082', name: 'Central Sash 24mm Bar', category: 'aluminium', unit: 'bar', rate_fils: 6900, bar_length_m: 6.0, weight_gm: 756, rate_source_flag: null },
  { code: '2075', name: 'Corner Joint Bar', category: 'aluminium', unit: 'bar', rate_fils: 14520, bar_length_m: 6.0, weight_gm: 1582, rate_source_flag: null },
  { code: '1417', name: 'Corner Joint 37mm Bar', category: 'aluminium', unit: 'bar', rate_fils: 40870, bar_length_m: 6.0, weight_gm: 4452, rate_source_flag: null },
  { code: '11598', name: 'Z Louver Bar', category: 'aluminium', unit: 'bar', rate_fils: 3490, bar_length_m: 6.0, weight_gm: 378, rate_source_flag: null },
  { code: '10617', name: '40x20 Channel Bar', category: 'aluminium', unit: 'bar', rate_fils: 3770, bar_length_m: 6.0, weight_gm: 410, rate_source_flag: null },
  { code: '20435', name: 'Tube 100x50x1.8mm Bar', category: 'aluminium', unit: 'bar', rate_fils: 10900, bar_length_m: 6.0, weight_gm: 1423, rate_source_flag: 'VARIANCE' },
  { code: '10307', name: '40x40x4 Angle Bar', category: 'aluminium', unit: 'bar', rate_fils: 7300, bar_length_m: 6.0, weight_gm: 821, rate_source_flag: null },
  { code: '11360', name: 'Threshold Bar', category: 'aluminium', unit: 'bar', rate_fils: 3310, bar_length_m: 6.0, weight_gm: 362, rate_source_flag: null },
  { code: '25978', name: 'Dummy 100mm Tube Bar', category: 'aluminium', unit: 'bar', rate_fils: 6640, bar_length_m: 6.0, weight_gm: 726, rate_source_flag: null },
  { code: '22421', name: 'Single Groove Bar', category: 'aluminium', unit: 'bar', rate_fils: 4070, bar_length_m: 6.0, weight_gm: 421, rate_source_flag: null },
  { code: '28456', name: 'Shutter Bar', category: 'aluminium', unit: 'bar', rate_fils: 4080, bar_length_m: 6.0, weight_gm: 424, rate_source_flag: null },
  { code: '10368', name: '20x20x1.2 Tube Bar', category: 'aluminium', unit: 'bar', rate_fils: 1310, bar_length_m: 6.0, weight_gm: 130, rate_source_flag: null },
  { code: '20253', name: '150x20x1.5mm Flat Bar', category: 'aluminium', unit: 'bar', rate_fils: 12030, bar_length_m: 6.0, weight_gm: 1353, rate_source_flag: null },
  { code: '2044', name: 'Casing Bar', category: 'aluminium', unit: 'bar', rate_fils: 1730, bar_length_m: 6.0, weight_gm: 200, rate_source_flag: 'SUSPECT' },

  // ─────────────────────────────────────────────────────────
  // ACCESSORIES & HARDWARE (15)
  // ─────────────────────────────────────────────────────────
  { code: '1125TW', name: 'Door Hinge Taiwan (Type A)', category: 'accessory', unit: 'pair', rate_fils: 3025, bar_length_m: null, weight_gm: null, rate_source_flag: 'CHECK_RATE' },
  { code: '1126TW', name: 'Door Hinge Taiwan (Type B)', category: 'accessory', unit: 'pair', rate_fils: 5170, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: '77SW', name: 'Door Handle Taiwan', category: 'accessory', unit: 'pair', rate_fils: 5170, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'ICSA-L20', name: 'Door Lock Italy', category: 'accessory', unit: 'pcs', rate_fils: 2090, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'D.CLOSER', name: 'Door Closer', category: 'accessory', unit: 'pcs', rate_fils: 4300, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'TB1', name: 'Tower Bolt', category: 'accessory', unit: 'pcs', rate_fils: 775, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'FINGER-CATCH', name: 'Finger Catch Taiwan', category: 'accessory', unit: 'pcs', rate_fils: 1540, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'STAY-ARM', name: 'Stay Arm', category: 'accessory', unit: 'pair', rate_fils: 2695, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'SL.LOCK.BIG', name: 'Sliding Lock Taiwan (Big)', category: 'accessory', unit: 'pcs', rate_fils: 2585, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'SL.LOCK.SMALL', name: 'Sliding Lock Taiwan (Small)', category: 'accessory', unit: 'pcs', rate_fils: 300, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'SL.ROLLER', name: 'Sliding Roller Taiwan', category: 'accessory', unit: 'pcs', rate_fils: 300, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'FLYSCREEN-ROLLER', name: 'Flyscreen Roller Taiwan', category: 'accessory', unit: 'pcs', rate_fils: 60, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'ALLENKEY', name: 'Allen Key', category: 'accessory', unit: 'pcs', rate_fils: 630, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'DUSTPLUG-BRUSH', name: 'Dust Plug with Brush', category: 'accessory', unit: 'pcs', rate_fils: 250, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'SIDE-END-CAP', name: 'Side End Cap', category: 'accessory', unit: 'pcs', rate_fils: 125, bar_length_m: null, weight_gm: null, rate_source_flag: null },

  // ─────────────────────────────────────────────────────────
  // GASKETS & SEALS (10)
  // ─────────────────────────────────────────────────────────
  { code: 'FLYSCREEN-4FT', name: 'Fly Screen 4 Feet', category: 'consumable', unit: 'mtr', rate_fils: 1500, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'FLYSCREEN-GASKET', name: 'Flyscreen Gasket', category: 'consumable', unit: 'mtr', rate_fils: 850, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'GASKET-FIX-2101', name: 'Gasket Fix 2mm', category: 'consumable', unit: 'mtr', rate_fils: 80, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'GASKET-GLAZE-2101', name: 'Gasket Glazing 1.5mm', category: 'consumable', unit: 'mtr', rate_fils: 120, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'GASKET-LIP-2110', name: 'Gasket Lip', category: 'consumable', unit: 'mtr', rate_fils: 120, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'GASKET-0035', name: 'Gasket 0035', category: 'consumable', unit: 'mtr', rate_fils: 120, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'GASKET-2112', name: 'Gasket 2112', category: 'consumable', unit: 'mtr', rate_fils: 120, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'BRUSH-ROLL', name: 'Brush Roll', category: 'consumable', unit: 'roll', rate_fils: 190, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'PROTECTION-TAPE', name: 'Protection Tape', category: 'consumable', unit: 'roll', rate_fils: 8700, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'WATER-CAP', name: 'Water Cap', category: 'consumable', unit: 'pcs', rate_fils: 20, bar_length_m: null, weight_gm: null, rate_source_flag: null },

  // ─────────────────────────────────────────────────────────
  // SCREWS & FIXINGS (6)
  // ─────────────────────────────────────────────────────────
  { code: 'SCREW-3X16-S', name: '3/4 Machine Screw 3x16', category: 'consumable', unit: 'pcs', rate_fils: 35, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'SCREW-3X16-L', name: '2-1/2 Machine Screw 3x16', category: 'consumable', unit: 'pcs', rate_fils: 150, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'RIVET-4X12', name: '4x12 Rivet', category: 'consumable', unit: 'pcs', rate_fils: 30, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'FIXING-SCREW-10X4', name: 'Fixing Screw 10x4 Inch', category: 'consumable', unit: 'pcs', rate_fils: 28, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'SCREW-8X0.75-CSK', name: '8x3/4 Countersunk Screw', category: 'consumable', unit: 'pcs', rate_fils: 28, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'RAWL-PLUG-6X40', name: '6x40 Rawl Plug', category: 'consumable', unit: 'pcs', rate_fils: 10, bar_length_m: null, weight_gm: null, rate_source_flag: null },

  // ─────────────────────────────────────────────────────────
  // GLASS (2)
  // ─────────────────────────────────────────────────────────
  { code: 'GLASS-GL1', name: 'Glass Type GL1', category: 'glass', unit: 'm2', rate_fils: 15000, bar_length_m: null, weight_gm: null, rate_source_flag: 'CHECK_RATE' },
  { code: 'GLASS-GL2', name: 'Glass Type GL2', category: 'glass', unit: 'm2', rate_fils: 16000, bar_length_m: null, weight_gm: null, rate_source_flag: 'CHECK_RATE' },

  // ─────────────────────────────────────────────────────────
  // CONSUMABLES — OTHER (2)
  // ─────────────────────────────────────────────────────────
  { code: 'SILICON-120RM', name: 'Silicon Sealant 120RM', category: 'consumable', unit: 'nos', rate_fils: 1900, bar_length_m: null, weight_gm: null, rate_source_flag: null },
  { code: 'POWDER-COATING', name: 'Powder Coating Charge', category: 'consumable', unit: 'kg', rate_fils: 130, bar_length_m: null, weight_gm: null, rate_source_flag: null },
];

async function seedMaterials(): Promise<void> {
  console.log('🔄 Material reset starting...\n');

  // Step 1: Delete dependent data first (bom_templates FK → materials)
  await db.query('DELETE FROM bom_templates');
  console.log('  🗑️  Cleared bom_templates');

  await db.query('DELETE FROM stock_movements');
  console.log('  🗑️  Cleared stock_movements');

  await db.query('DELETE FROM materials');
  console.log('  🗑️  Cleared materials');

  console.log('');

  // Step 2: Insert all 65 materials
  let inserted = 0;

  for (const m of MATERIALS) {
    await db.query(
      `INSERT INTO materials
         (code, name, category, unit, rate_fils, bar_length_m, weight_gm, rate_source_flag, stock_qty, is_active)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,0,true)`,
      [
        m.code,
        m.name,
        m.category,
        m.unit,
        m.rate_fils,
        m.bar_length_m,
        m.weight_gm,
        m.rate_source_flag,
      ],
    );
    inserted++;
  }

  // ─── Summary ──────────────────────────────────────────────
  const flagged = MATERIALS.filter((m) => m.rate_source_flag !== null);
  const byCategory: Record<string, number> = {};
  for (const m of MATERIALS) {
    byCategory[m.category] = (byCategory[m.category] ?? 0) + 1;
  }

  console.log('✅ MATERIAL_RESET_SUMMARY');
  console.log('─'.repeat(40));
  console.log(`  Total inserted     : ${inserted}`);
  console.log(`  aluminium profiles : ${byCategory['aluminium'] ?? 0}`);
  console.log(`  accessories        : ${byCategory['accessory'] ?? 0}`);
  console.log(`  consumables        : ${byCategory['consumable'] ?? 0}`);
  console.log(`  glass              : ${byCategory['glass'] ?? 0}`);
  console.log('─'.repeat(40));
  console.log(`  Flagged rates      : ${flagged.length}`);
  for (const m of flagged) {
    console.log(`    [${m.rate_source_flag}] ${m.code} — ${m.name}`);
  }
  console.log('─'.repeat(40));
  console.log('\n🎉 Done.\n');

  await db.end();
}

seedMaterials().catch((err) => {
  console.error('❌ Material seed failed:', err);
  process.exit(1);
});
