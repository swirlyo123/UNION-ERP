/**
 * Dev seed: creates admin user + full material master + BOM templates + component BOM lines.
 * Run: npm run seed
 *
 * Rates are in fils (BHD × 1000).
 * Sources: MASTER_SKU_LIST.xlsx, 57-Villa & 73-Villa Procurement Tracking Reports.
 */
import '../config/env';
import { db } from '../config/db';
import { UserRole, LanguagePref } from '@erp/shared';

// ---------------------------------------------------------------------------
// Material Master — all codes match actual UWA procurement codes
// rate_fils = BHD rate × 1000 (per bar / per m2 / per pcs as noted)
// ---------------------------------------------------------------------------

const MATERIALS = [
  // ── Aluminium profiles — Espace 50 / G55 series (unit: bar) ──────────────
  { code: 'E1201',  name: 'L Frame Bar',                 category: 'aluminium', unit: 'bar', rate_fils: 8040,  bar_length_m: 6.0, weight_gm: 840  },
  { code: 'E1200',  name: 'L Frame Bar (Heavy)',          category: 'aluminium', unit: 'bar', rate_fils: 8290,  bar_length_m: 6.0, weight_gm: 896  },
  { code: 'E1208',  name: 'L Frame Door Bar',             category: 'aluminium', unit: 'bar', rate_fils: 10860, bar_length_m: 6.4, weight_gm: 1064 },
  { code: 'E1222',  name: 'Transom 44.7mm Bar',           category: 'aluminium', unit: 'bar', rate_fils: 11940, bar_length_m: 6.0, weight_gm: 1337 },
  { code: 'E1224',  name: 'Door Skirting 39.7mm Bar',     category: 'aluminium', unit: 'bar', rate_fils: 16540, bar_length_m: 6.0, weight_gm: 1728 },
  { code: 'E1250',  name: 'Transom Bar',                  category: 'aluminium', unit: 'bar', rate_fils: 8540,  bar_length_m: 6.0, weight_gm: 967  },
  { code: 'E1230',  name: 'Window Sash Bar',              category: 'aluminium', unit: 'bar', rate_fils: 9180,  bar_length_m: 6.0, weight_gm: 959  },
  { code: 'E1237',  name: 'Door Sash Inside Opening Bar', category: 'aluminium', unit: 'bar', rate_fils: 11170, bar_length_m: 6.4, weight_gm: 1094 },
  { code: 'E1238',  name: 'Door Sash Outside Opening Bar',category: 'aluminium', unit: 'bar', rate_fils: 11190, bar_length_m: 6.4, weight_gm: 1096 },
  { code: 'E1412',  name: 'Glazing Bead Bar (213g)',      category: 'aluminium', unit: 'bar', rate_fils: 2040,  bar_length_m: 6.0, weight_gm: 213  },
  { code: 'E1413',  name: 'Glazing Bead Bar (184g)',      category: 'aluminium', unit: 'bar', rate_fils: 1760,  bar_length_m: 6.0, weight_gm: 184  },
  { code: 'E1414',  name: 'Glazing Bead Bar (170g)',      category: 'aluminium', unit: 'bar', rate_fils: 1630,  bar_length_m: 6.0, weight_gm: 170  },
  // ── Aluminium profiles — Galaxie 26 / G26 series (sliding system) ────────
  { code: 'E2060',  name: 'All Round Frame Bar',          category: 'aluminium', unit: 'bar', rate_fils: 17620, bar_length_m: 6.0, weight_gm: 1890 },
  { code: 'E2043',  name: 'All Round Fly Screen Bar',     category: 'aluminium', unit: 'bar', rate_fils: 4320,  bar_length_m: 6.0, weight_gm: 451  },
  { code: 'E2080',  name: 'Cover Joint Casing Bar',       category: 'aluminium', unit: 'bar', rate_fils: 7990,  bar_length_m: 6.0, weight_gm: 832  },
  { code: 'E2081',  name: 'Bottom Sash 24mm Bar',         category: 'aluminium', unit: 'bar', rate_fils: 7340,  bar_length_m: 6.0, weight_gm: 691  },
  { code: 'E2082',  name: 'Central Sash 24mm Bar',        category: 'aluminium', unit: 'bar', rate_fils: 6900,  bar_length_m: 6.0, weight_gm: 756  },
  // ── Aluminium profiles — other / special ─────────────────────────────────
  { code: '2075',   name: 'Corner Joint Bar',             category: 'aluminium', unit: 'bar', rate_fils: 14520, bar_length_m: 6.0, weight_gm: 1582 },
  { code: '1417',   name: 'Corner Joint 37mm Bar',        category: 'aluminium', unit: 'bar', rate_fils: 40870, bar_length_m: 6.0, weight_gm: 4452 },
  { code: '11598',  name: 'Z Louver Bar',                 category: 'aluminium', unit: 'bar', rate_fils: 3490,  bar_length_m: 6.0, weight_gm: 378  },
  { code: '10617',  name: '40×20 Channel Bar',            category: 'aluminium', unit: 'bar', rate_fils: 3770,  bar_length_m: 6.0, weight_gm: 410  },
  { code: '20435',  name: 'Tube 100×50×1.8mm Bar',        category: 'aluminium', unit: 'bar', rate_fils: 10900, bar_length_m: 6.0, weight_gm: 1423 },
  { code: '2044',   name: 'Casing Bar',                   category: 'aluminium', unit: 'bar', rate_fils: 7050,  bar_length_m: 6.0, weight_gm: 200  },
  { code: '10307',  name: '40×40×4 Angle Bar',            category: 'aluminium', unit: 'bar', rate_fils: 7300,  bar_length_m: 6.0, weight_gm: 821  },
  { code: '11360',  name: 'Threshold Bar',                category: 'aluminium', unit: 'bar', rate_fils: 3310,  bar_length_m: 6.0, weight_gm: 362  },
  { code: '25978',  name: 'Dummy 100mm Tube Bar',         category: 'aluminium', unit: 'bar', rate_fils: 6640,  bar_length_m: 6.0, weight_gm: 726  },
  { code: '22421',  name: 'Single Groove Bar',            category: 'aluminium', unit: 'bar', rate_fils: 4070,  bar_length_m: 6.0, weight_gm: 421  },
  { code: '28456',  name: 'Shutter Bar',                  category: 'aluminium', unit: 'bar', rate_fils: 4080,  bar_length_m: 6.0, weight_gm: 424  },
  { code: '10368',  name: '20×20×1.2 Tube Bar',           category: 'aluminium', unit: 'bar', rate_fils: 1310,  bar_length_m: 6.0, weight_gm: 130  },
  { code: '20253',  name: '150×20×1.5mm Flat Bar',        category: 'aluminium', unit: 'bar', rate_fils: 12030, bar_length_m: 6.0, weight_gm: 1353 },
  // ── Glass (unit: m2) ─────────────────────────────────────────────────────
  { code: 'GL1',    name: 'Glass GL1 (Clear Float 24mm)', category: 'glass',     unit: 'm2',  rate_fils: 15000, bar_length_m: null, weight_gm: null },
  { code: 'GL2',    name: 'Glass GL2 (Tinted 24mm)',      category: 'glass',     unit: 'm2',  rate_fils: 16000, bar_length_m: null, weight_gm: null },
  // ── Hardware accessories ──────────────────────────────────────────────────
  { code: '1125TW',        name: 'D.Hinges Taiwan (pair)',         category: 'accessory', unit: 'pair', rate_fils: 4950,  bar_length_m: null, weight_gm: null },
  { code: '1126TW',        name: 'D.Hinges Taiwan (single)',       category: 'accessory', unit: 'pcs',  rate_fils: 4500,  bar_length_m: null, weight_gm: null },
  { code: '77SW',          name: 'D.Handle Taiwan',                category: 'accessory', unit: 'pcs',  rate_fils: 3950,  bar_length_m: null, weight_gm: null },
  { code: 'ICSA-L20',      name: 'D.Lock Italy (ICSA L20)',        category: 'accessory', unit: 'pcs',  rate_fils: 3950,  bar_length_m: null, weight_gm: null },
  { code: 'D.CLOSER',      name: 'Door Closer',                    category: 'accessory', unit: 'pcs',  rate_fils: 4250,  bar_length_m: null, weight_gm: null },
  { code: 'TB1',           name: 'Tower Bolt',                     category: 'accessory', unit: 'pcs',  rate_fils: 1630,  bar_length_m: null, weight_gm: null },
  { code: 'FINGER-CATCH',  name: 'Finger Catch Taiwan',            category: 'accessory', unit: 'pcs',  rate_fils: 950,   bar_length_m: null, weight_gm: null },
  { code: 'STAY-ARM',      name: 'Stay Arm',                       category: 'accessory', unit: 'pair', rate_fils: 1500,  bar_length_m: null, weight_gm: null },
  { code: 'SL.LOCK-BIG',   name: 'Sliding Lock Taiwan (big)',      category: 'accessory', unit: 'pcs',  rate_fils: 1375,  bar_length_m: null, weight_gm: null },
  { code: 'SL.LOCK-SML',   name: 'Sliding Lock Taiwan (small)',    category: 'accessory', unit: 'pcs',  rate_fils: 1375,  bar_length_m: null, weight_gm: null },
  { code: 'SL.ROLLER',     name: 'Sliding Roller Taiwan',          category: 'accessory', unit: 'pcs',  rate_fils: 290,   bar_length_m: null, weight_gm: null },
  { code: 'FLY-SCREEN-4',  name: 'Fly Screen 4ft',                 category: 'accessory', unit: 'pcs',  rate_fils: 750,   bar_length_m: null, weight_gm: null },
  { code: 'FLYSCREEN-RLR', name: 'Flyscreen Roller Taiwan',        category: 'accessory', unit: 'pcs',  rate_fils: 52,    bar_length_m: null, weight_gm: null },
  { code: 'ALLENKEY',      name: 'Allen Key',                      category: 'accessory', unit: 'pcs',  rate_fils: 423,   bar_length_m: null, weight_gm: null },
  { code: 'DUSTPLUG',      name: 'Dust Plug with Brush',           category: 'accessory', unit: 'pcs',  rate_fils: 120,   bar_length_m: null, weight_gm: null },
  { code: 'SIDE-END-CAP',  name: 'Side End Cap',                   category: 'accessory', unit: 'pcs',  rate_fils: 52,    bar_length_m: null, weight_gm: null },
  // ── Gaskets & seals (unit: m) ─────────────────────────────────────────────
  { code: 'GASKET-FIX',    name: 'Gasket Fix 2101 2mm',            category: 'consumable', unit: 'm',  rate_fils: 65,    bar_length_m: null, weight_gm: null },
  { code: 'GASKET-GLAZ',   name: 'Gasket Glazing 2101 1.5mm',      category: 'consumable', unit: 'm',  rate_fils: 60,    bar_length_m: null, weight_gm: null },
  { code: 'GASKET-LIP',    name: 'Gasket Lip 2110',                category: 'consumable', unit: 'm',  rate_fils: 65,    bar_length_m: null, weight_gm: null },
  { code: 'GASKET-0035',   name: 'Gasket 0035',                    category: 'consumable', unit: 'roll', rate_fils: 95,  bar_length_m: null, weight_gm: null },
  { code: 'GASKET-2112',   name: 'Gasket 2112',                    category: 'consumable', unit: 'nos',  rate_fils: 105, bar_length_m: null, weight_gm: null },
  { code: 'FLYSCREEN-GSK', name: 'Flyscreen Gasket',               category: 'consumable', unit: 'm',  rate_fils: 750,   bar_length_m: null, weight_gm: null },
  { code: 'BRUSH',         name: 'Brush Roll',                     category: 'consumable', unit: 'roll', rate_fils: 190, bar_length_m: null, weight_gm: null },
  { code: 'PROT-TAPE',     name: 'Protection Tape Roll',           category: 'consumable', unit: 'roll', rate_fils: 8700, bar_length_m: null, weight_gm: null },
  { code: 'WATER-CAP',     name: 'Water Cap',                      category: 'consumable', unit: 'set',  rate_fils: 20,  bar_length_m: null, weight_gm: null },
  // ── Screws & fixings ──────────────────────────────────────────────────────
  { code: 'SCREW-SM',      name: '3×16 3/4" Machine Screw',        category: 'consumable', unit: 'pcs',  rate_fils: 35,  bar_length_m: null, weight_gm: null },
  { code: 'SCREW-LG',      name: '3×16 2.5" Machine Screw',        category: 'consumable', unit: 'pcs',  rate_fils: 150, bar_length_m: null, weight_gm: null },
  { code: 'RIVET',         name: 'Rivet 4×12',                     category: 'consumable', unit: 'pcs',  rate_fils: 30,  bar_length_m: null, weight_gm: null },
  { code: 'FIX-SCREW',     name: 'Fixing Screw 10×4"',             category: 'consumable', unit: 'pcs',  rate_fils: 28,  bar_length_m: null, weight_gm: null },
  { code: 'SCSK-SCREW',    name: '8×3/4 Countersunk Screw',        category: 'consumable', unit: 'pcs',  rate_fils: 28,  bar_length_m: null, weight_gm: null },
  { code: 'RAWAL-PLUG',    name: 'Rawal Plug 6×40',                category: 'consumable', unit: 'pcs',  rate_fils: 10,  bar_length_m: null, weight_gm: null },
  // ── Sealant ───────────────────────────────────────────────────────────────
  { code: 'SILICON',       name: 'Silicon 120RM',                  category: 'consumable', unit: 'nos',  rate_fils: 1350, bar_length_m: null, weight_gm: null },
];

// ---------------------------------------------------------------------------
// BOM per villa type (aggregated per-villa quantities)
// Sources: 57-Villa & 73-Villa Procurement Tracking Reports
// ---------------------------------------------------------------------------

const BOM: Array<{ villa_type: string; material_code: string; qty_per_villa: number }> = [
  // ── D1 VILLA ─────────────────────────────────────────────────────────────
  // Aluminium profiles (bars per villa)
  { villa_type: 'D1', material_code: 'E1201',   qty_per_villa: 39    },
  { villa_type: 'D1', material_code: 'E1208',   qty_per_villa: 16    },
  { villa_type: 'D1', material_code: 'E1237',   qty_per_villa: 7     },
  { villa_type: 'D1', material_code: 'E1238',   qty_per_villa: 7     },
  { villa_type: 'D1', material_code: 'E1413',   qty_per_villa: 14    },
  { villa_type: 'D1', material_code: 'E1230',   qty_per_villa: 8     },
  { villa_type: 'D1', material_code: '2044',    qty_per_villa: 4     },
  { villa_type: 'D1', material_code: '11598',   qty_per_villa: 22    },
  { villa_type: 'D1', material_code: '10617',   qty_per_villa: 4     },
  // Accessories
  { villa_type: 'D1', material_code: '1125TW',  qty_per_villa: 22    },
  { villa_type: 'D1', material_code: '1126TW',  qty_per_villa: 3     },
  { villa_type: 'D1', material_code: '77SW',    qty_per_villa: 5     },
  { villa_type: 'D1', material_code: 'ICSA-L20', qty_per_villa: 7   },
  { villa_type: 'D1', material_code: 'D.CLOSER', qty_per_villa: 4   },
  { villa_type: 'D1', material_code: 'TB1',     qty_per_villa: 2     },
  { villa_type: 'D1', material_code: 'FINGER-CATCH', qty_per_villa: 4 },
  { villa_type: 'D1', material_code: 'STAY-ARM', qty_per_villa: 4   },
  { villa_type: 'D1', material_code: 'SL.LOCK-BIG', qty_per_villa: 3 },
  { villa_type: 'D1', material_code: 'SL.LOCK-SML', qty_per_villa: 2 },
  { villa_type: 'D1', material_code: 'SL.ROLLER', qty_per_villa: 16 },
  { villa_type: 'D1', material_code: 'WATER-CAP', qty_per_villa: 58 },
  { villa_type: 'D1', material_code: 'ALLENKEY', qty_per_villa: 1   },
  { villa_type: 'D1', material_code: 'DUSTPLUG', qty_per_villa: 6   },
  { villa_type: 'D1', material_code: 'SIDE-END-CAP', qty_per_villa: 20 },
  // Gaskets
  { villa_type: 'D1', material_code: 'GASKET-FIX',  qty_per_villa: 165 },
  { villa_type: 'D1', material_code: 'GASKET-LIP',  qty_per_villa: 95  },
  { villa_type: 'D1', material_code: 'GASKET-GLAZ', qty_per_villa: 35  },
  { villa_type: 'D1', material_code: 'GASKET-0035', qty_per_villa: 3   },
  { villa_type: 'D1', material_code: 'GASKET-2112', qty_per_villa: 5   },
  // Fixings
  { villa_type: 'D1', material_code: 'SCREW-SM',   qty_per_villa: 500  },
  { villa_type: 'D1', material_code: 'SCREW-LG',   qty_per_villa: 100  },
  { villa_type: 'D1', material_code: 'RIVET',      qty_per_villa: 300  },
  { villa_type: 'D1', material_code: 'FIX-SCREW',  qty_per_villa: 150  },
  { villa_type: 'D1', material_code: 'RAWAL-PLUG', qty_per_villa: 150  },
  { villa_type: 'D1', material_code: 'SILICON',    qty_per_villa: 20   },
  // Glass
  { villa_type: 'D1', material_code: 'GL1',  qty_per_villa: 36.1 },
  { villa_type: 'D1', material_code: 'GL2',  qty_per_villa: 1.9  },
  // ── D2 VILLA ─────────────────────────────────────────────────────────────
  { villa_type: 'D2', material_code: 'E1201',   qty_per_villa: 39    },
  { villa_type: 'D2', material_code: 'E1208',   qty_per_villa: 16    },
  { villa_type: 'D2', material_code: 'E1237',   qty_per_villa: 7     },
  { villa_type: 'D2', material_code: 'E1238',   qty_per_villa: 7     },
  { villa_type: 'D2', material_code: 'E1413',   qty_per_villa: 14    },
  { villa_type: 'D2', material_code: 'E1230',   qty_per_villa: 8     },
  { villa_type: 'D2', material_code: '2044',    qty_per_villa: 4     },
  { villa_type: 'D2', material_code: '11598',   qty_per_villa: 22    },
  { villa_type: 'D2', material_code: '1125TW',  qty_per_villa: 22    },
  { villa_type: 'D2', material_code: '77SW',    qty_per_villa: 5     },
  { villa_type: 'D2', material_code: 'ICSA-L20', qty_per_villa: 7   },
  { villa_type: 'D2', material_code: 'D.CLOSER', qty_per_villa: 4   },
  { villa_type: 'D2', material_code: 'STAY-ARM', qty_per_villa: 4   },
  { villa_type: 'D2', material_code: 'SL.LOCK-BIG', qty_per_villa: 3 },
  { villa_type: 'D2', material_code: 'SL.ROLLER', qty_per_villa: 16 },
  { villa_type: 'D2', material_code: 'WATER-CAP', qty_per_villa: 57 },
  { villa_type: 'D2', material_code: 'GASKET-FIX',  qty_per_villa: 165 },
  { villa_type: 'D2', material_code: 'GASKET-LIP',  qty_per_villa: 95  },
  { villa_type: 'D2', material_code: 'GASKET-GLAZ', qty_per_villa: 35  },
  { villa_type: 'D2', material_code: 'SCREW-SM',   qty_per_villa: 500  },
  { villa_type: 'D2', material_code: 'RIVET',      qty_per_villa: 300  },
  { villa_type: 'D2', material_code: 'FIX-SCREW',  qty_per_villa: 150  },
  { villa_type: 'D2', material_code: 'SILICON',    qty_per_villa: 20   },
  { villa_type: 'D2', material_code: 'GL1',  qty_per_villa: 36.1 },
  { villa_type: 'D2', material_code: 'GL2',  qty_per_villa: 1.9  },
  // ── D3 VILLA ─────────────────────────────────────────────────────────────
  { villa_type: 'D3', material_code: 'E1201',   qty_per_villa: 34    },
  { villa_type: 'D3', material_code: 'E1208',   qty_per_villa: 14    },
  { villa_type: 'D3', material_code: 'E1237',   qty_per_villa: 6     },
  { villa_type: 'D3', material_code: 'E1238',   qty_per_villa: 6     },
  { villa_type: 'D3', material_code: 'E1413',   qty_per_villa: 12    },
  { villa_type: 'D3', material_code: 'E1230',   qty_per_villa: 7     },
  { villa_type: 'D3', material_code: '11598',   qty_per_villa: 20    },
  { villa_type: 'D3', material_code: '1125TW',  qty_per_villa: 22    },
  { villa_type: 'D3', material_code: '77SW',    qty_per_villa: 5     },
  { villa_type: 'D3', material_code: 'ICSA-L20', qty_per_villa: 7   },
  { villa_type: 'D3', material_code: 'D.CLOSER', qty_per_villa: 4   },
  { villa_type: 'D3', material_code: 'STAY-ARM', qty_per_villa: 3   },
  { villa_type: 'D3', material_code: 'SL.LOCK-BIG', qty_per_villa: 3 },
  { villa_type: 'D3', material_code: 'SL.ROLLER', qty_per_villa: 16 },
  { villa_type: 'D3', material_code: 'WATER-CAP', qty_per_villa: 58 },
  { villa_type: 'D3', material_code: 'GASKET-FIX',  qty_per_villa: 155 },
  { villa_type: 'D3', material_code: 'GASKET-LIP',  qty_per_villa: 90  },
  { villa_type: 'D3', material_code: 'GASKET-GLAZ', qty_per_villa: 32  },
  { villa_type: 'D3', material_code: 'SCREW-SM',   qty_per_villa: 500  },
  { villa_type: 'D3', material_code: 'RIVET',      qty_per_villa: 280  },
  { villa_type: 'D3', material_code: 'FIX-SCREW',  qty_per_villa: 140  },
  { villa_type: 'D3', material_code: 'SILICON',    qty_per_villa: 18   },
  { villa_type: 'D3', material_code: 'GL1',  qty_per_villa: 38.3 },
  { villa_type: 'D3', material_code: 'GL2',  qty_per_villa: 1.9  },
];

// ---------------------------------------------------------------------------
// Component BOM lines — which materials go into each window/door template
// component_code matches templates.code in the templates table
// role: describes what function the material serves in the component
// confidence: 'high' = confirmed from source docs, 'medium' = inferred
// ---------------------------------------------------------------------------

type BomLine = { component_code: string; material_code: string; role: string; confidence: string };

const COMPONENT_BOM: BomLine[] = [
  // ── W01: 4-Panel Fixed Window (G55S, Espace 50, 1400×5600) ───────────────
  { component_code: 'W01', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W01', material_code: '2044',      role: 'casing',         confidence: 'high'   },
  { component_code: 'W01', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W01', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W01', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W01', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W01', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W01', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W01', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'   },
  { component_code: 'W01', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'W01', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },

  // ── W02: Bottom-Hung Window (G55FS, Espace 50, 600×400) ─────────────────
  { component_code: 'W02', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W02', material_code: 'E1230',     role: 'sash',           confidence: 'high'   },
  { component_code: 'W02', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W02', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W02', material_code: 'STAY-ARM',  role: 'stay_arm',       confidence: 'high'   },
  { component_code: 'W02', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W02', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W02', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W02', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W02', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'   },
  { component_code: 'W02', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },

  // ── W02A: Bottom-Hung Window (G55FS, Espace 50, 600×1200) ───────────────
  { component_code: 'W02A', material_code: 'E1201',     role: 'frame',          confidence: 'high'  },
  { component_code: 'W02A', material_code: 'E1230',     role: 'sash',           confidence: 'high'  },
  { component_code: 'W02A', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'  },
  { component_code: 'W02A', material_code: 'GL1',       role: 'glass',          confidence: 'high'  },
  { component_code: 'W02A', material_code: 'STAY-ARM',  role: 'stay_arm',       confidence: 'high'  },
  { component_code: 'W02A', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'  },
  { component_code: 'W02A', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high'},
  { component_code: 'W02A', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'  },
  { component_code: 'W02A', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'  },
  { component_code: 'W02A', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'  },
  { component_code: 'W02A', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'  },

  // ── W03: 2-Panel Fixed Window / Combined Frame (G55S, 2200×2000) ─────────
  { component_code: 'W03', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W03', material_code: '2044',      role: 'casing',         confidence: 'high'   },
  { component_code: 'W03', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W03', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W03', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W03', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W03', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W03', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W03', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'   },
  { component_code: 'W03', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },

  // ── W04: 2-Panel Fixed Window / Combined Frame (G55S, 1200×1200) ─────────
  { component_code: 'W04', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W04', material_code: '2044',      role: 'casing',         confidence: 'high'   },
  { component_code: 'W04', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W04', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W04', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W04', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W04', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W04', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W04', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'   },
  { component_code: 'W04', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },

  // ── W05: 3-Panel Sliding Door (G26PC32, Galaxie 26, 3500×2300) ───────────
  { component_code: 'W05', material_code: 'E2060',      role: 'frame',          confidence: 'high'  },
  { component_code: 'W05', material_code: 'E2081',      role: 'sash_bottom',    confidence: 'high'  },
  { component_code: 'W05', material_code: 'E2082',      role: 'sash_central',   confidence: 'high'  },
  { component_code: 'W05', material_code: 'E2080',      role: 'cover_joint',    confidence: 'high'  },
  { component_code: 'W05', material_code: 'E2043',      role: 'fly_screen',     confidence: 'high'  },
  { component_code: 'W05', material_code: 'GL1',        role: 'glass',          confidence: 'high'  },
  { component_code: 'W05', material_code: 'SL.LOCK-BIG', role: 'lock',         confidence: 'high'  },
  { component_code: 'W05', material_code: 'SL.ROLLER',  role: 'roller',         confidence: 'high'  },
  { component_code: 'W05', material_code: 'FLYSCREEN-RLR', role: 'screen_roller', confidence: 'high'},
  { component_code: 'W05', material_code: 'DUSTPLUG',   role: 'dust_plug',      confidence: 'high'  },
  { component_code: 'W05', material_code: 'SIDE-END-CAP', role: 'end_cap',      confidence: 'high'  },
  { component_code: 'W05', material_code: 'FLY-SCREEN-4', role: 'screen_mesh',  confidence: 'high'  },
  { component_code: 'W05', material_code: 'FLYSCREEN-GSK', role: 'screen_gasket', confidence: 'high'},
  { component_code: 'W05', material_code: 'BRUSH',      role: 'brush_seal',     confidence: 'high'  },
  { component_code: 'W05', material_code: 'SILICON',    role: 'sealant',        confidence: 'high'  },
  { component_code: 'W05', material_code: 'SCREW-SM',   role: 'fastener',       confidence: 'high'  },
  { component_code: 'W05', material_code: 'RIVET',      role: 'fastener',       confidence: 'high'  },
  { component_code: 'W05', material_code: 'RAWAL-PLUG', role: 'wall_fixing',    confidence: 'high'  },

  // ── W06: 2-Panel Sliding Door (G26PC22, Galaxie 26, 2250×2100) ───────────
  { component_code: 'W06', material_code: 'E2060',      role: 'frame',          confidence: 'high'  },
  { component_code: 'W06', material_code: 'E2081',      role: 'sash_bottom',    confidence: 'high'  },
  { component_code: 'W06', material_code: 'E2080',      role: 'cover_joint',    confidence: 'high'  },
  { component_code: 'W06', material_code: 'E2043',      role: 'fly_screen',     confidence: 'high'  },
  { component_code: 'W06', material_code: 'GL1',        role: 'glass',          confidence: 'high'  },
  { component_code: 'W06', material_code: 'SL.LOCK-BIG', role: 'lock',         confidence: 'high'  },
  { component_code: 'W06', material_code: 'SL.ROLLER',  role: 'roller',         confidence: 'high'  },
  { component_code: 'W06', material_code: 'FLYSCREEN-RLR', role: 'screen_roller', confidence: 'high'},
  { component_code: 'W06', material_code: 'DUSTPLUG',   role: 'dust_plug',      confidence: 'high'  },
  { component_code: 'W06', material_code: 'SIDE-END-CAP', role: 'end_cap',      confidence: 'high'  },
  { component_code: 'W06', material_code: 'FLY-SCREEN-4', role: 'screen_mesh',  confidence: 'high'  },
  { component_code: 'W06', material_code: 'FLYSCREEN-GSK', role: 'screen_gasket', confidence: 'high'},
  { component_code: 'W06', material_code: 'BRUSH',      role: 'brush_seal',     confidence: 'high'  },
  { component_code: 'W06', material_code: 'SILICON',    role: 'sealant',        confidence: 'high'  },
  { component_code: 'W06', material_code: 'SCREW-SM',   role: 'fastener',       confidence: 'high'  },
  { component_code: 'W06', material_code: 'RIVET',      role: 'fastener',       confidence: 'high'  },

  // ── W07: 2-Panel Fixed Window / Combined Frame (G55S, 400×2100) ──────────
  { component_code: 'W07', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W07', material_code: '2044',      role: 'casing',         confidence: 'high'   },
  { component_code: 'W07', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W07', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W07', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W07', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W07', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W07', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W07', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },

  // ── W08: Fixed Frame Window, 1 pane (G55FX, Espace 50, 600×3200) ─────────
  { component_code: 'W08', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W08', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W08', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W08', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W08', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W08', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W08', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W08', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'   },
  { component_code: 'W08', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },

  // ── W09: 2-Panel Fixed Window / Combined Frame (G55S, 1500×1750) ─────────
  { component_code: 'W09', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W09', material_code: '2044',      role: 'casing',         confidence: 'high'   },
  { component_code: 'W09', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W09', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W09', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W09', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W09', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W09', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W09', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'   },
  { component_code: 'W09', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },

  // ── W10: Bottom-Hung Window (G55FS, Espace 50, 600×1200) ────────────────
  { component_code: 'W10', material_code: 'E1201',     role: 'frame',          confidence: 'high'   },
  { component_code: 'W10', material_code: 'E1230',     role: 'sash',           confidence: 'high'   },
  { component_code: 'W10', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'W10', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'W10', material_code: 'STAY-ARM',  role: 'stay_arm',       confidence: 'high'   },
  { component_code: 'W10', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'W10', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'W10', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'W10', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'W10', material_code: 'WATER-CAP', role: 'end_cap',        confidence: 'high'   },
  { component_code: 'W10', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },

  // ── D04: Tank Room Louver Door (G55PF2, 2 leaves, 1600×1900) ─────────────
  { component_code: 'D04', material_code: 'E1208',     role: 'frame',          confidence: 'high'   },
  { component_code: 'D04', material_code: 'E1237',     role: 'sash_inside',    confidence: 'high'   },
  { component_code: 'D04', material_code: 'E1238',     role: 'sash_outside',   confidence: 'high'   },
  { component_code: 'D04', material_code: '11598',     role: 'louver_blade',   confidence: 'high'   },
  { component_code: 'D04', material_code: '10617',     role: 'louver_channel', confidence: 'high'   },
  { component_code: 'D04', material_code: '1125TW',    role: 'hinge',          confidence: 'high'   },
  { component_code: 'D04', material_code: '77SW',      role: 'handle',         confidence: 'high'   },
  { component_code: 'D04', material_code: 'ICSA-L20',  role: 'lock',           confidence: 'high'   },
  { component_code: 'D04', material_code: 'D.CLOSER',  role: 'door_closer',    confidence: 'high'   },
  { component_code: 'D04', material_code: 'TB1',       role: 'tower_bolt',     confidence: 'high'   },
  { component_code: 'D04', material_code: 'GASKET-LIP', role: 'gasket_lip',    confidence: 'high'   },
  { component_code: 'D04', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'D04', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'D04', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'D04', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },

  // ── D05: Gas Cabin Louver Door (G55FF1, 1 leaf, 900×1400) ────────────────
  { component_code: 'D05', material_code: 'E1208',     role: 'frame',          confidence: 'high'   },
  { component_code: 'D05', material_code: 'E1237',     role: 'sash',           confidence: 'high'   },
  { component_code: 'D05', material_code: '11598',     role: 'louver_blade',   confidence: 'high'   },
  { component_code: 'D05', material_code: '10617',     role: 'louver_channel', confidence: 'high'   },
  { component_code: 'D05', material_code: '1125TW',    role: 'hinge',          confidence: 'high'   },
  { component_code: 'D05', material_code: '77SW',      role: 'handle',         confidence: 'high'   },
  { component_code: 'D05', material_code: 'ICSA-L20',  role: 'lock',           confidence: 'high'   },
  { component_code: 'D05', material_code: 'GASKET-LIP', role: 'gasket_lip',    confidence: 'high'   },
  { component_code: 'D05', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'D05', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'D05', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'D05', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },

  // ── D06: Maid Toilet Door (G55EFP1, 1 leaf, 800×2100, 2× glass panels) ──
  { component_code: 'D06', material_code: 'E1208',     role: 'frame',          confidence: 'high'   },
  { component_code: 'D06', material_code: 'E1237',     role: 'sash_inside',    confidence: 'high'   },
  { component_code: 'D06', material_code: 'E1238',     role: 'sash_outside',   confidence: 'high'   },
  { component_code: 'D06', material_code: 'E1224',     role: 'door_skirting',  confidence: 'high'   },
  { component_code: 'D06', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'D06', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'D06', material_code: '1125TW',    role: 'hinge',          confidence: 'high'   },
  { component_code: 'D06', material_code: '77SW',      role: 'handle',         confidence: 'high'   },
  { component_code: 'D06', material_code: 'ICSA-L20',  role: 'lock',           confidence: 'high'   },
  { component_code: 'D06', material_code: 'D.CLOSER',  role: 'door_closer',    confidence: 'high'   },
  { component_code: 'D06', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'D06', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'D06', material_code: 'GASKET-LIP', role: 'gasket_lip',    confidence: 'high'   },
  { component_code: 'D06', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'D06', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'D06', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'D06', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },

  // ── D07: Roof Door (G55EFP1, 1 leaf, 1000×2000, 1× glass panel) ──────────
  { component_code: 'D07', material_code: 'E1208',     role: 'frame',          confidence: 'high'   },
  { component_code: 'D07', material_code: 'E1237',     role: 'sash_inside',    confidence: 'high'   },
  { component_code: 'D07', material_code: 'E1238',     role: 'sash_outside',   confidence: 'high'   },
  { component_code: 'D07', material_code: 'E1224',     role: 'door_skirting',  confidence: 'high'   },
  { component_code: 'D07', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'D07', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'D07', material_code: '1125TW',    role: 'hinge',          confidence: 'high'   },
  { component_code: 'D07', material_code: '77SW',      role: 'handle',         confidence: 'high'   },
  { component_code: 'D07', material_code: 'ICSA-L20',  role: 'lock',           confidence: 'high'   },
  { component_code: 'D07', material_code: 'D.CLOSER',  role: 'door_closer',    confidence: 'high'   },
  { component_code: 'D07', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'D07', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'D07', material_code: 'GASKET-LIP', role: 'gasket_lip',    confidence: 'high'   },
  { component_code: 'D07', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'D07', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'D07', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'D07', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },

  // ── D08: Kitchen Door (G55EFP1, 1 leaf, 1000×2300, 2× glass panels) ─────
  { component_code: 'D08', material_code: 'E1208',     role: 'frame',          confidence: 'high'   },
  { component_code: 'D08', material_code: 'E1237',     role: 'sash_inside',    confidence: 'high'   },
  { component_code: 'D08', material_code: 'E1238',     role: 'sash_outside',   confidence: 'high'   },
  { component_code: 'D08', material_code: 'E1224',     role: 'door_skirting',  confidence: 'high'   },
  { component_code: 'D08', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'D08', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'D08', material_code: '1125TW',    role: 'hinge',          confidence: 'high'   },
  { component_code: 'D08', material_code: '77SW',      role: 'handle',         confidence: 'high'   },
  { component_code: 'D08', material_code: 'ICSA-L20',  role: 'lock',           confidence: 'high'   },
  { component_code: 'D08', material_code: 'D.CLOSER',  role: 'door_closer',    confidence: 'high'   },
  { component_code: 'D08', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'D08', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'D08', material_code: 'GASKET-LIP', role: 'gasket_lip',    confidence: 'high'   },
  { component_code: 'D08', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'D08', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'D08', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'D08', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },

  // ── D09: Maid Room Door (G55EFP1, 1 leaf, 900×2100, 1× glass panel) ─────
  { component_code: 'D09', material_code: 'E1208',     role: 'frame',          confidence: 'high'   },
  { component_code: 'D09', material_code: 'E1237',     role: 'sash_inside',    confidence: 'high'   },
  { component_code: 'D09', material_code: 'E1238',     role: 'sash_outside',   confidence: 'high'   },
  { component_code: 'D09', material_code: 'E1224',     role: 'door_skirting',  confidence: 'high'   },
  { component_code: 'D09', material_code: 'E1413',     role: 'glazing_bead',   confidence: 'high'   },
  { component_code: 'D09', material_code: 'GL1',       role: 'glass',          confidence: 'high'   },
  { component_code: 'D09', material_code: '1125TW',    role: 'hinge',          confidence: 'high'   },
  { component_code: 'D09', material_code: '77SW',      role: 'handle',         confidence: 'high'   },
  { component_code: 'D09', material_code: 'ICSA-L20',  role: 'lock',           confidence: 'high'   },
  { component_code: 'D09', material_code: 'D.CLOSER',  role: 'door_closer',    confidence: 'high'   },
  { component_code: 'D09', material_code: 'GASKET-FIX',  role: 'gasket_fix',   confidence: 'high'   },
  { component_code: 'D09', material_code: 'GASKET-GLAZ', role: 'gasket_glazing', confidence: 'high' },
  { component_code: 'D09', material_code: 'GASKET-LIP', role: 'gasket_lip',    confidence: 'high'   },
  { component_code: 'D09', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'D09', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'D09', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'D09', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },

  // ── D10: SMP / Water Meter Box (G55FF2, 2 leaves, 1140×1140) ────────────
  { component_code: 'D10', material_code: 'E1208',     role: 'frame',          confidence: 'high'   },
  { component_code: 'D10', material_code: 'E1237',     role: 'sash_inside',    confidence: 'high'   },
  { component_code: 'D10', material_code: '11598',     role: 'louver_blade',   confidence: 'high'   },
  { component_code: 'D10', material_code: '10617',     role: 'louver_channel', confidence: 'high'   },
  { component_code: 'D10', material_code: '1125TW',    role: 'hinge',          confidence: 'high'   },
  { component_code: 'D10', material_code: 'GASKET-LIP', role: 'gasket_lip',    confidence: 'high'   },
  { component_code: 'D10', material_code: 'SILICON',   role: 'sealant',        confidence: 'high'   },
  { component_code: 'D10', material_code: 'FIX-SCREW', role: 'fastener',       confidence: 'high'   },
  { component_code: 'D10', material_code: 'RIVET',     role: 'fastener',       confidence: 'high'   },
  { component_code: 'D10', material_code: 'RAWAL-PLUG', role: 'wall_fixing',   confidence: 'high'   },
];

// ---------------------------------------------------------------------------
// Seed runner
// ---------------------------------------------------------------------------

async function seed() {
  console.log('🌱 Seeding database...\n');

  // 1. Admin user
  await db.query(
    `INSERT INTO users (name, phone, email, role, language_pref, is_active)
     VALUES ($1, $2, $3, $4, $5, true)
     ON CONFLICT (phone) DO NOTHING`,
    ['Admin User', '+97300000000', 'admin@aluminiumwood.bh', UserRole.Admin, LanguagePref.En],
  );
  console.log('✅ Admin user');

  // 2. Materials — full catalogue with real codes and rates
  let matCount = 0;
  for (const m of MATERIALS) {
    await db.query(
      `INSERT INTO materials (code, name, category, unit, rate_fils, stock_qty, bar_length_m, weight_gm)
       VALUES ($1,$2,$3,$4,$5,0,$6,$7)
       ON CONFLICT (code) DO UPDATE SET
         name = EXCLUDED.name,
         category = EXCLUDED.category,
         unit = EXCLUDED.unit,
         rate_fils = EXCLUDED.rate_fils,
         bar_length_m = EXCLUDED.bar_length_m,
         weight_gm = EXCLUDED.weight_gm,
         updated_at = NOW()`,
      [m.code, m.name, m.category, m.unit, m.rate_fils, m.bar_length_m ?? null, m.weight_gm ?? null],
    );
    matCount++;
  }
  console.log(`✅ ${matCount} materials`);

  // 3. BOM templates (villa-level aggregated quantities)
  let bomCount = 0;
  for (const b of BOM) {
    const mat = await db.query<{ id: string }>(
      'SELECT id FROM materials WHERE code = $1',
      [b.material_code],
    );
    if (!mat.rows[0]) {
      console.warn(`  ⚠️  Skipping BOM entry — material not found: ${b.material_code}`);
      continue;
    }
    await db.query(
      `INSERT INTO bom_templates (villa_type, material_id, qty_per_villa)
       VALUES ($1,$2,$3)
       ON CONFLICT (villa_type, material_id) DO UPDATE SET
         qty_per_villa = EXCLUDED.qty_per_villa,
         updated_at = NOW()`,
      [b.villa_type, mat.rows[0].id, b.qty_per_villa],
    );
    bomCount++;
  }
  console.log(`✅ ${bomCount} villa BOM entries (D1, D2, D3)`);

  // 4. Component BOM lines — per template, which materials are used and in what role
  let compBomCount = 0;
  for (const line of COMPONENT_BOM) {
    await db.query(
      `INSERT INTO component_bom_lines (component_code, material_code, role, confidence)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (component_code, material_code) DO UPDATE SET
         role = EXCLUDED.role,
         confidence = EXCLUDED.confidence`,
      [line.component_code, line.material_code, line.role, line.confidence],
    );
    compBomCount++;
  }
  console.log(`✅ ${compBomCount} component BOM lines (W01–W10, D04–D10)`);

  console.log('\n🎉 Seed complete!');
  console.log('   Admin login: +97300000000');
  console.log('   Material rates loaded from MASTER_SKU_LIST.xlsx');
  console.log('   Component BOMs filled for W01–W10, D04–D10\n');

  await db.end();
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
