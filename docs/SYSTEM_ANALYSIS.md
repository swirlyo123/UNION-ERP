# UWA ERP — System Analysis Document

**Prepared for:** Unfold Creative Studio (Developers)
**Project:** Khadr Gardens Project — 206 Villas at Diyar al Muharaq (Aluminium Units)
**Client:** AHK Contracting
**Consultant:** Middle East Architects
**Company:** Union World Aluminium (UWA)
**Analysis Date:** 2026-03-17

---

## Table of Contents

1. [Aluminium Profile Codes](#1-aluminium-profile-codes)
2. [Accessory Items](#2-accessory-items)
3. [Window Types (W-01 to W-11)](#3-window-types)
4. [Door Types (D-04 to D-14)](#4-door-types)
5. [Villa Types](#5-villa-types)
6. [Quotation Format (Window Templates)](#6-quotation-format)
7. [Cost Estimation Structure](#7-cost-estimation-structure)
8. [Labour Cost Structure](#8-labour-cost-structure)
9. [Installation Tracking Structure](#9-installation-tracking-structure)
10. [Procurement Tracking Structure](#10-procurement-tracking-structure)
11. [Production Tracking Structure](#11-production-tracking-structure)
12. [Payment / Statement of Account Structure](#12-payment--statement-of-account-structure)
13. [PPM Report Structure](#13-ppm-report-structure)
14. [Pending Management Review Structure](#14-pending-management-review-structure)
15. [Cross-Cutting ERP Observations](#15-cross-cutting-erp-observations)

---

## Source Files

| File | Description |
|------|-------------|
| `57 VILLA - PROCUREMENT TRACKING REPORT.pdf` | Full material procurement data for 57-villa batch |
| `73 VILLA - PROCUREMENT TRACKING REPORT.pdf` | Full material procurement data for 73-villa batch |
| `FABRICATION & INSTALLATION - TARGET PLAN vs REPORT.pdf` | Target vs actual for 53-villa March 2026 batch |
| `INSTALLATION STATUS REPORT.pdf` | Per-villa installation status grid (Al Wasem project — 221 villas) |
| `SEQUENCE-WISE PRODUCTION STATUS REPORT.pdf` | Production stage tracking for 130-villa batch |
| `UWA - SOA - PAYABLES - MARCH 2026 (12.03.2026).pdf` | Supplier statement of account / payables |
| `window templates.pdf` | Installux Gulf quotation estimate with exact models and prices |
| `PPM Report.xlsx` | Plant, Property & Machinery maintenance report |
| `List of pending - Management review and approval - UWA.xlsx` | Factory management action items |

> ⚠️ FLAG: The Installation Status Report references project "16ASST 221 VILLAS AT AL WASEM" — this is a **different project** from the Khadr Gardens 206-villa project. The same window/door mark codes (W-01 to W-11, D-04 to D-14) and villa types (D1/D2/D3) are used across both projects. Developers must support multiple concurrent projects under the same company.

---

## 1. Aluminium Profile Codes

**Source:** 57 Villa & 73 Villa Procurement Tracking Reports

These are aluminium extrusion profiles purchased per bar (NOS = number of bars, either 6.0m or 6.4m). The procurement report tracks budget vs purchased vs balance to purchase for each batch of villas.

### Column Definitions for Procurement Report

| Column | Formula | Description |
|--------|---------|-------------|
| a | — | Budget Quantity (bars) |
| b | — | Budget Rate (BHD per bar) |
| c = a × b | — | Budget Amount (BHD) |
| d | — | Purchased Quantity (bars) |
| e | — | Purchased Rate (BHD per bar) |
| f = d × e | — | Purchased Amount (BHD) |
| g | — | Balance to Purchase Quantity |
| h | — | Balance Rate (BHD per unit) |
| i = g × h | — | Balance Amount (BHD) |
| j = d + g | — | Cumulative Quantity (purchased + balance) |
| k = i / j | — | Weighted Average Rate |
| l = f + i | — | Cumulative Amount (total committed) |
| m = j − a | — | Quantity Variance (over/under budget) |
| n = c − i | — | Amount Variance (budget amount minus balance amount) |

### Aluminium Profile Master List

| Sl | Item Code | Description | Weight (g/m) | Bar Length (m) | Unit | Budget Rate (BHD/bar) | Purchased Rate 57-Villa (BHD/bar) | Purchased Rate 73-Villa (BHD/bar) |
|----|-----------|-------------|-------------|----------------|------|----------------------|----------------------------------|----------------------------------|
| 1 | E1201 | L FRAME | 0.840 | 6.0 | NOS | 8.064 | 8.100 | 7.459 |
| 2 | E1200 | L FRAME | 0.896 | 6.0 | NOS | 8.570 | 8.600 | 7.956 |
| 3 | E1208 | L FRAME DOOR | 1.064 | 6.4 | NOS | 10.214 | 10.900 | 10.078 |
| 4 | E1222 | TRANSOM 44.7 mm | 1.337 | 6.0 | NOS | 12.340 | 12.900 | 11.873 |
| 5 | E1224 | DOOR SKIRTING 39.7 mm | 1.728 | 6.0 | NOS | 16.589 | 16.600 | 15.345 |
| 6 | E1250 | TRANSOM | 0.967 | 6.0 | NOS | 9.283 | 9.300 | 8.587 |
| 7 | E1230 | WINDOW SASH | 0.959 | 6.0 | NOS | 9.206 | 9.200 | 8.516 |
| 8 | E1237 | DOOR SASH INSIDE OPENING | 1.094 | 6.4 | NOS | 10.900 | 11.200 | 10.362 |
| 9 | E1238 | DOOR SASH OUTSIDE OPENING | 1.096 | 6.4 | NOS | 10.900 | 11.200 | 10.381 |
| 10 | E1412 | GLAZING BEAD | 0.213 | 6.0 | NOS | 2.045 | 2.200 | 1.891 |
| 11 | E1413 | GLAZING BEAD | 0.184 | 6.0 | NOS | 1.757 | 1.850 | (see note) |
| 13 | E2060 | ALL ROUND FRAME | 1.890 | 6.0 | NOS | 17.261 | 18.000 | (see note) |
| 14 | E2043 | ALL ROUND FLY SCREEN | 0.451 | 6.0 | NOS | 4.330 | 4.300 | (see note) |
| 15 | E2080 | COVER JOINT CASING | 0.832 | 6.0 | NOS | 7.987 | 8.000 | (see note) |
| 16 | E2081 | BOTTOM SASH 24MM | 0.691 | 6.0 | NOS | 6.634 | 6.600 | (see note) |
| 17 | E2082 | CENTRAL SASH 24MM | 0.756 | 6.0 | NOS | 7.258 | 7.200 | (see note) |
| 18 | 2075 | CORNER JOINT | 1.582 | 6.0 | NOS | 16.720 | 15.200 | (see note) |
| 19 | 1417 | CORNER JOINT 37MM | 4.452 | 6.0 | NOS | 47.080 | 42.800 | (see note) |
| 20 | 11598 | Z LOUVER | 0.378 | 6.0 | NOS | 4.041 | 3.674 | 3.674 |
| 21 | 10617 | 40×20 CHANNEL | 0.410 | 6.0 | NOS | 4.000 | 2.950 | 2.950 |
| 22 | 20435 | TUBE 100×50×1.8MM | 1.423 | 6.0 | NOS | 7.755 | 12.380 | 12.380 |
| 23 | 10307 | 40×40×4 ANGLE | 16.163 | — | NOS | — | — | — |
| 24 | 11360 | THRESHOLD | — | — | NOS | — | — | — |
| 25 | 25978 | DUMMY 100mm TUBE | 0.726 | — | NOS | — | — | — |
| 26 | 22421 | SINGLE GROVE | 0.421 | — | NOS | — | — | — |
| 27 | 28456 | SHUTTER | 0.424 | — | NOS | — | — | — |
| 28 | 10368 | 20×20×1.2 TUBE | 0.130 | 6.0 | NOS | — | — | — |
| 29 | 20253 | 150×20×1.5MM FLAT | 1.353 | 6.0 | NOS | — | — | — |
| 30 | 2044 | CASING | 0.200 | 6.0 | NOS | — | 7.057 | 3.149 |

> ⚠️ FLAG: Purchased rates for profiles in the 73-villa batch are generally lower than the 57-villa batch (e.g. E1201 dropped from 8.100 to 7.459 BHD/bar), indicating successful price renegotiation. However, Item 22 (TUBE 100×50×1.8MM) shows a budget rate of BHD 7.755 but was purchased at BHD 12.380 in both batches — a cost overrun of BHD 4.625/bar. This is the largest unit variance in the profiles list and should trigger an alert in the ERP.

> ⚠️ FLAG: Items 23–30 have incomplete rate/quantity data extracted from the PDF. The PDF layout for these rows is dense and some data may have been missed. These profiles need to be confirmed directly with UWA and entered manually in the system.

> ⚠️ FLAG: Item 12 is listed in the column heading sequence but no code or description was extracted from either report. There may be a phantom row or a profile that is blank/omitted.

### Powdercoating Line Item

| Sl | Description | Unit | Budget Rate (BHD/kg) | Purchased Rate (BHD/kg) |
|----|-------------|------|----------------------|--------------------------|
| 32 | POWDERCOATING | kg | 0.125 | 0.125 |

Powdercoating cost = Total aluminium weight (kg) × BHD 0.125/kg. The total weight is the sum of (Profile Qty × Weight g/m × Bar Length m / 1000) across all profiles.

**57-villa batch powdercoating:** Budget weight 18,499.9 kg → Budget amount BHD 2,312.49. Purchased: 6,847 kg at BHD 0.125 = BHD 855.88. Balance: 18,500 kg remaining at BHD 0.125 = BHD 2,312.50.

> ⚠️ FLAG: The 57-villa report shows 6,847 kg powdercoated vs 18,499.9 kg budgeted — only 37% of the powdercoating budget consumed. This suggests the 57-villa batch is approximately one-third complete in terms of profiles processed through powdercoating, or the budgeted weight significantly overstates actual weight. Requires clarification.

---

## 2. Accessory Items

**Source:** 57 Villa & 73 Villa Procurement Tracking Reports

### Hardware Accessories

| Sl | Item Code | Description | Unit | Budget Rate (BHD) | Purchased Rate (BHD) |
|----|-----------|-------------|------|-------------------|----------------------|
| 33 | 1125 TW | D.HINGES TAIWAN (pair) | PAIR | 4.950 | 4.950 |
| 34 | 1126 TW | D.HINGES TAIWAN (single) | PCS | 4.500 | 4.500 |
| 35 | 77SW | D.HANDLE TAIWAN | PCS | 3.950 | 3.950 |
| 36 | ICSA L20 | D.LOCK ITALY | PCS | 3.950 | 3.950 |
| 37 | D.CLOSER | DOOR CLOSER | MTR | 4.250 | 4.250 |
| 38 | TB1 | TOWER BOLT | PCS | 1.630 | 1.630 |
| 39 | FINGER CATCH | FINGER CATCH TAIWAN | PCS | 0.950 | 0.950 |
| 40 | STAY ARM | STAY ARM | PCS | 1.500 | 1.500 |
| 41 | SL.LOCK (big) | SL.LOCK TAIWAN big | PCS | 1.375 | 1.375 |
| 42 | SL.LOCK (small) | SL.LOCK TAIWAN small | PCS | 1.375 | 1.375 |
| 43 | SL.ROLLER | SL.ROLLER TAIWAN | MTR | 0.290 | 0.290 |
| 44 | FLYSCREEN ROLLER | FLYSCREEN ROLLER TAIWAN | MTR | 0.052 | 0.052 |
| 45 | ALLENKEY | ALLENKEY | MTR | 0.423 | 0.423 |
| 46 | DUSTPLUG WITH BRUS | DUSTPLUG WITH BRUSH | MTR | 0.120 | 0.120 |
| 47 | SIDE END CAP | SIDE END CAP | MTR | 0.052 | 0.052 |
| 48 | FLY SCREEN 4' | FLY SCREEN 4' | PCS | 0.750 | 0.750 |
| 49 | FLYSCREEN GASKET | FLYSCREEN GASKET | PCS | 0.750 | 0.750 |
| 50 | GASKET FIX (2101) | GASKET FIX 2mm | PCS | 0.065 | 0.065 |
| 51 | GASKET GLAZING 2101 | GASKET GLAZING 1.5mm | PCS | 0.060 | 0.060 |
| 52 | GASKET LIP 2110 | GASKET LIP | MTR | 0.065 | 0.065 |
| 53 | GASKET 0035 | GASKET 0035 | ROLL | 0.095 | 0.095 |
| 54 | GASKET 2112 | GASKET 2112 | NOS | 0.105 | 0.105 |
| 55 | BRUSH | BRUSH | M2 | 3.800 | 3.800 |
| 56 | PROTECTION TAPE | PROTECTION TAPE | M2 | 8.700 | 8.700 |
| 57 | WATER CAP | WATER CAP | SET | 0.020 | 0.020 |
| — | WETHER STRIP 7×6MM BLACK | WEATHER STRIP 7×6MM BLACK | PCS | 3.200 | 3.200 |
| — | WETHER STRIP 4.7×5MM BLACK | WEATHER STRIP 4.7×5MM BLACK | PCS | 3.200 | 3.200 |

> ⚠️ FLAG: The D.CLOSER unit is listed as "MTR" (per metre) which is unusual for a door closer — door closers are normally per unit (PCS). This may mean the item code refers to a "closer seal" strip measured in metres rather than a hydraulic door closer. Confirm with UWA.

### Glass (GL) Items

| Sl | Code | Description | Unit | Budget Rate (BHD/sqm) | Purchased Rate (BHD/sqm) |
|----|------|-------------|------|----------------------|--------------------------|
| 58 | GL1 | GLASS GL1 | SQM | 15.000 | 15.000 |
| 59 | GL2 | GLASS GL2 | SQM | 16.000 | 16.000 |

> ⚠️ FLAG: The glass type descriptions GL1 and GL2 are not elaborated in any source document. GL2 is priced higher at BHD 16/sqm vs GL1 at BHD 15/sqm. Based on the Installux estimate infill specifications (all panes are "24MM"), both glass types are 24mm insulated units. The difference is likely tinting, safety rating, or glass composition. Confirm with UWA. The system should store full glass specifications (thickness, type, tint, safety rating).

**57-villa batch glass:** GL1 = 2,064.58 sqm at BHD 15 = BHD 30,968.73; GL2 = 107.53 sqm at BHD 16 = BHD 1,720.40. Total glass budget = BHD 32,689.13.

**73-villa batch glass:** Extracted later in document; budget quantities and amounts are proportionally larger.

### Consumables / Fixings

| Description | Unit | Budget Rate (BHD) |
|-------------|------|-------------------|
| 3×16 3/4 machine screw | PCS | 0.035 |
| 3×16 2.5" machine screw | PCS | 0.150 |
| Rivet 4×12 | PCS | 0.030 |
| Fixing screw 10×4" | PCS | 0.028 |
| 8×3/4 SCSK screw | PCS | 0.028 |
| Rawal plug 6×40 | PCS | 0.010 |
| Silicon 120RM — Champagne | NOS | 1.350 (budget 1.900) |
| Silicon 120RM — Black | NOS | 1.350 |

> ⚠️ FLAG: Silicon champagne budget rate is BHD 1.900 but purchased at BHD 1.350 — a favourable variance of BHD 0.55/unit. For the 57-villa batch, 1,710 units were budgeted at BHD 1.900 (BHD 3,249) but purchased at BHD 1.350 (BHD 2,308.50), saving BHD 940.50.

> ⚠️ FLAG: The 73-villa batch shows silicon champagne purchased at 2,190 units (budget 1,460), which is 730 units over budget quantity. This is a negative quantity variance (m = j - a = -730). This suggests the material consumption for the 73-villa batch exceeded the estimated usage. Quantities should be re-estimated from actual BOM data.

### Procurement Batch Totals

| Batch | Budget Amount (BHD) | Cumulative Amount (BHD) | Variance (BHD) |
|-------|---------------------|------------------------|----------------|
| 57 Villas | ~89,671 | ~86,906 | +2,765 (under budget) |
| 73 Villas | ~125,186 | ~116,728 | +8,458 (over budget) |

> ⚠️ FLAG: The 73-villa batch shows a larger unfavourable variance (BHD 8,458) compared to the 57-villa batch. This is likely driven by the TUBE 100×50×1.8MM overrun and the silicon overrun noted above.

---

## 3. Window Types

**Source:** Fabrication & Installation Target Plan, Sequence-Wise Production Status Report, Installation Status Report, Window Templates PDF (Installux Gulf)

All windows/doors use the Installux "Espace 50" (G55 series) or "Galaxie 26" (G26 series) aluminium system. Finish: Bright Powdercoating (gloss 85%). Reference estimate B-4190/00 (M) dated 02/11/2026 for 220 Villas.

| Mark | Description | Installux Model | Outer Dimensions L×H (mm) | Location in Villa | Glass/Infill Spec |
|------|-------------|----------------|--------------------------|-------------------|--------------------|
| W-01 | 4-PANEL FIXED WINDOW | G55S | 1400×5600 | GARAGE | 24MM (WxH: 1326×2742) |
| W-02 | BOTTOM-HUNG WINDOW (2 per villa) | G55FS | 600×400 | TOILETS (Guest Room & Toilet) | 24MM (WxH: 451×250) |
| W-02A | BOTTOM-HUNG WINDOW | G55FS | 600×1200 | TOILETS | 24MM (WxH: 451×1050) |
| W-02B | FIXED WINDOW | — | 600×800 | RF — STORE / MAID ROOM | — |
| W-03 | 2-PANEL FIXED WINDOW (Combined Frame) | G55S | 2200×2000 | DINING | 24MM (WxH: 1042×1926) |
| W-04 | 2-PANEL FIXED WINDOW (Combined Frame) | G55S | 1200×1200 | DIRTY KITCHEN | 24MM (WxH: 542×1126) |
| W-05 | 3-PANEL SLIDING DOOR | G26PC32 | 3500×2300 | LIVING ROOM | 24MM (WxH: 1087×2100) per panel |
| W-05(S) | SLIDING SHUTTER PANELS (for W-05) | — | — | LIVING ROOM | — |
| W-06 | 2-PANEL SLIDING DOOR | G26PC22 | 2250×2100 | MASTER BEDROOM | 24MM (WxH: 1017×1900) |
| W-06(S) | SLIDING SHUTTER PANELS (for W-06) | — | — | MASTER BEDROOM | — |
| W-06A | 2-PANEL SLIDING DOOR (variant) | — | 2300×2100 (installation report) | MASTER BEDROOM | — |
| W-06A(S) | SLIDING SHUTTER PANELS (for W-06A) | — | — | MASTER BEDROOM | — |
| W-07 | 2-PANEL FIXED WINDOW (Combined Frame) | G55S | 400×2100 | FF — BEDROOM 1 TOILET | 24MM (WxH: 326×992) — 2 panes |
| W-08 / W-08(TOP) | 3-PANEL FIXED WINDOW (Fixed Frame) | G55FX | 600×3200 | STAIRCASE — top section | 24MM (WxH: 526×3126) |
| W-08(BOTTOM) / W-08' | 3-PANEL FIXED WINDOW (Fixed Frame) | G55FX | 600×2000 | STAIRCASE — bottom section | 24MM (WxH: 526×1926) |
| W-09 | 2-PANEL FIXED WINDOW (Combined Frame) | G55S | 1500×1750 | FF — BEDROOM 1 | 24MM (WxH: 692×1676) |
| W-09A | 2-PANEL SLIDING WINDOW | — | 1000×1750 or 1300×1750 | FF — BEDROOM 2 | — |
| W-09A(S) | SLIDING SHUTTER PANELS (for W-09A) | — | — | FF — BEDROOM 2 | — |
| W-10 | BOTTOM-HUNG WINDOW | G55FS | 600×1200 | ROOF — TOILET | 24MM (WxH: 451×1050) |
| W-11 | 2-PANEL FIXED WINDOW | — | 1100×2000 or 1400×2000 or 1200×2000 | FF — LIVING ROOM | — |

> ⚠️ FLAG: W-06 dimensions appear inconsistently: 2250×2100 in the Installux window template, 2600×2100 in the installation status report, and the fabrication plan uses 2200×2000 for W-03 (Dining). These inconsistencies likely reflect villa type D1/D2/D3 variants having different master bedroom bay sizes. The ERP must store per-villa-type dimension variants for each mark code.

> ⚠️ FLAG: W-09A is noted in the installation report as "W9A-1000×1750 SLIDING WINDOW SHUTTER GLAZING NOT DONE (GLASS ORDERED)" and W-11 as "W11-1100×2000 FIX WINDOW GLAZING NOT DONE (GLASS ORDERED)". The system must support partial completion: frame installed but glazing pending.

> ⚠️ FLAG: W-02 is listed as "2 NOS" in the fabrication plan, meaning 2 units per villa (one for guest room toilet, one for another toilet). The Installux estimate lists W-02 with qty 220 first, then the same mark with qty 440 (2 per villa). The ERP BOM must reflect the multiplier.

> ⚠️ FLAG: W-07 in the Installux estimate shows 440 units (2 per villa) at BHD 17.28 each, plus a second pricing line of 220 units at BHD 21.94 each. This dual pricing for the same mark may reflect two different panel sizes within W-07 (e.g. the 400×2100 frame has two glass panes counted separately).

### Installux Gulf Unit Prices (Estimate B-4190/00 — 220 Villas)

| Mark | Qty | Unit Price (BHD) | Total HT (BHD) | Notes |
|------|-----|-----------------|----------------|-------|
| D04 — frame | 220 | 78.59 | 17,289.80 | Inward Opening French Door, 2 Leaves |
| D04 — louver infill | 220 | 35.08 | 7,717.60 | Louver panels for D04 |
| D06 — frame | 220 | 70.74 | 15,562.80 | Low-traffic door |
| D06 — alt pricing | 220 | 68.95 | 15,169.00 | ⚠️ Two price lines; may be comparison |
| D08 — frame | 220 | 75.76 | 16,667.20 | Low-traffic door, 1000×2300 |
| D08 — alt pricing | 220 | 70.33 | 15,472.60 | ⚠️ Two price lines |
| D10 — frame | 220 | 46.73 | 10,280.60 | Inward opening window, 2 leaves |
| D10 — alt pricing | 220 | 45.91 | 10,100.20 | ⚠️ Two price lines |
| W02 | 220 | 19.74 | 4,342.80 | Bottom-hung window, 600×400 |
| W02 (×440) | 440 | 26.93 | 11,849.20 | ⚠️ Same mark, double quantity — 2 per villa |
| W03 | 220 | 31.65 | 6,963.00 | Combined frame, 2200×2000 |
| W03 — alt pricing | 220 | 19.53 | 4,296.60 | ⚠️ Two price lines |
| W05 | 220 | 92.79 | 20,413.80 | Sliding door 3 leaves, 3500×2300 |
| W05 — alt pricing | 220 | 64.26 | 14,137.20 | ⚠️ Two price lines |
| W07 — (×440) | 440 | 17.28 | 7,603.20 | Combined frame, 400×2100 |
| W07 | 220 | 21.94 | 4,826.80 | ⚠️ Two price lines |
| W08' | 220 | 15.71 | 3,456.20 | Fixed frame 1 pane, 600×2000 |
| W08' (×440) | 440 | 25.82 | 11,360.80 | ⚠️ Two price lines |
| W10 | 220 | 26.93 | 5,924.60 | Bottom-hung, 600×1200 |
| **TOTAL** | | | **BHD 203,434.00** | |

> ⚠️ FLAG: Multiple marks show two pricing lines (D06, D08, D10, W03, W05, W07, W08'). This appears to be a comparison quotation showing two price options. The lower price may be for updated or alternative specifications. The final accepted price per mark is unclear from the document alone.

---

## 4. Door Types

**Source:** Fabrication & Installation Target Plan, Sequence-Wise Production Status Report, Installation Status Report, Window Templates PDF

| Mark | Description | Installux Model | Outer Dimensions L×H (mm) | Location in Villa | Configuration / Infill |
|------|-------------|----------------|--------------------------|-------------------|------------------------|
| D-04 | TANK ROOM LOUVER DOOR | G55PF2 | 1600×1900 | TANK ROOM | Inward Opening French Door, 2 leaves; LOUVERS PLADES locally supplied (WxH: 672×1751 per leaf) |
| D-05 | GAS CABIN LOUVER DOOR | G55FF1 | 900×1400 | GAS CABIN | Inward Opening Window, 1 leaf; LOUVERS PLADES locally supplied (WxH: 751×1281) |
| D-06 | MAID TOILET DOOR | G55EFP1 | 800×2100 | MAID'S TOILET | Low-traffic door, 1 leaf; 2× 24MM panels (594×976, 594×892) |
| D-07 | ROOF DOOR | G55EFP1 | 1000×2000 | ROOF | Low-traffic door, 1 leaf; 24MM panel (794×1810) |
| D-08 | KITCHEN DOOR | G55EFP1 | 1000×2300 | DIRTY KITCHEN | Low-traffic door, 1 leaf; 2× 24MM panels (794×1176, 794×892) |
| D-09 | MAID ROOM DOOR | G55EFP1 | 900×2100 | MAID'S ROOM | Low-traffic door, 1 leaf; 24MM panel (694×1910) |
| D-10 | SMP BOX / WATER METER BOX | G55FF2 | 1140×1140 | GF — SMP / WATER METER PANEL | Inward Opening Window, 2 leaves; LOUVERS PLADES locally supplied (WxH: 442×991 per leaf) |
| D-11 | MAIN GATE | — | 1400×1600 | MAIN GATE | Gate — details not in Installux estimate |
| D-12 | ELV BOX (Service Line) | — | 900×1100 | SERVICE LINE | Electrical/ELV access panel |
| D-13 | ELV BOX (Ground Floor) | — | 400×400 | ELV @ GF | Electrical/ELV access panel |
| D-14 | ELV BOX (Roof) | — | 400×400 | ELV @ ROOF | Electrical/ELV access panel |

> ⚠️ FLAG: D-04 and D-05 specify "LOUVERS PLADES (TO BE SUPPLIED LOCALLY)" — these louvre blade panels are fabricated or sourced locally, NOT from Installux. The Z-LOUVER profile (code 11598) and 40×20 CHANNEL (code 10617) in the aluminium profile list are likely used for these locally fabricated louvre panels.

> ⚠️ FLAG: D-10 is labelled "SMP BOX" in the fabrication target plan but "WATER M.BOX" (Water Meter Box) in the installation status report. The installation report shows three variants of D-10 with different dimensions (1140×1140, 1100×1800, 300×300). The Installux estimate confirms D-10 is 1140×1140 (Water Meter Box with 2-leaf opening). The 1100×1800 and 300×300 variants of D-10 in the installation report may be sub-types (possibly SMB Box / Fire Safety panel). These must be sub-typed as D-10a, D-10b, D-10c or given separate mark codes.

> ⚠️ FLAG: D-11 (Main Gate) and D-12/D-13/D-14 (ELV Boxes) are NOT in the Installux quotation estimate, meaning they are likely sourced from a different supplier or fabricated in-house. The ELV boxes (D-12, D-13, D-14) show "O" (zero / not applicable) in several production rows, suggesting they may not be part of the aluminium scope and are installed by the electrical subcontractor.

---

## 5. Villa Types

**Source:** Installation Status Report, Fabrication & Installation Target Plan

### Villa Type Codes

Three primary villa design types are used: **D1**, **D2**, **D3**. Additional types **D4** through **D10** appear in later villa number ranges in the installation report.

> ⚠️ FLAG: There is a naming collision between villa type codes (D1–D10 for building design types in the installation status report) and door codes (D-04 to D-14 for aluminium door units). The ERP must maintain completely separate namespaces: `villa_type` (D1, D2, D3…) and `door_mark` (D-04, D-05…). UI labels must distinguish these clearly.

### Villa Type Distribution (Al Wasem — sampled from installation report)

| Villa Number | Villa Type | Garage Orientation |
|-------------|------------|-------------------|
| 1 | D3 | Right |
| 2–6 | D2 | Left |
| 7 | D2 | Right |
| 12–20 | D2 | Right |
| 21 | D3 | Left |
| 51 | D3 | Left |
| 56 | D1 | Right |
| 61 | D3 | Right |
| 62 | D3 | Left |
| 63 | D2 | Left |
| 71 | D2 | Right |
| 72 | D3 | Right |
| 73 | D4 | Right |
| 74 | D5 | Right |
| 75–79 | D6–D10 | Right |
| 80 | D3 | Right |
| 88 | D4 | Left |
| 89 | D5 | Right |
| 90–97 | D1 or D2 | Right |
| 98 | D2 | Right |
| 99–100 | D3 | Right/Left |

> ⚠️ FLAG: D4–D10 villa types appear at a specific block of villa numbers (73–80, 88–89) and are relatively rare. This may represent a different block or cluster within the same project having a different building design. Alternatively, villa types D4–D10 in the installation report may actually be the door types D-04 to D-10 inadvertently listed in the "V.TYPE" column — a data quality issue. Requires clarification with UWA. For safety, the ERP should support at minimum D1, D2, D3 as primary villa types.

### Per-Villa Window & Door Schedule (Khadr Gardens — Standard Villa)

Based on the Fabrication & Installation Target Plan (53-villa March 2026 batch), one villa contains:

| Mark | Description | Qty/Villa | Location |
|------|-------------|-----------|----------|
| W-01 | 4-PANEL FIXED WINDOW | 1 | Garage |
| W-02 | BOTTOM-HUNG WINDOW | 2 | Toilets (Guest Room / GF toilet) |
| W-02A | BOTTOM-HUNG WINDOW | 1 | Toilet (additional) |
| W-02B | FIXED WINDOW | 1 | RF — Store / Maid Room |
| W-03 | 2-PANEL FIXED WINDOW | 1 | Dining |
| W-04 | 2-PANEL FIXED WINDOW | 1 | Dirty Kitchen |
| W-05 | 3-PANEL SLIDING DOOR | 1 | Living Room |
| W-05(S) | SLIDING SHUTTERS | 2 | Living Room |
| W-06 or W-06A | 2-PANEL SLIDING DOOR | 1 | Master Bedroom (variant per villa type) |
| W-06(S) or W-06A(S) | SLIDING SHUTTERS | 2 | Master Bedroom |
| W-07 | 2-PANEL FIXED WINDOW | 1–2 | FF — Bedroom 1 Toilet |
| W-08(TOP) | 3-PANEL FIXED WINDOW | 1 | Staircase top |
| W-08(BOTTOM) | 3-PANEL FIXED WINDOW | 1 | Staircase bottom |
| W-09 | 2-PANEL FIXED WINDOW | 1 | FF — Bedroom 1 |
| W-09A | 2-PANEL SLIDING WINDOW | 1 | FF — Bedroom 2 |
| W-09A(S) | SLIDING SHUTTERS | 2 | FF — Bedroom 2 |
| W-10 | BOTTOM-HUNG WINDOW | 1 | Roof Toilet |
| W-11 | 2-PANEL FIXED WINDOW | varies | FF — Living Room |
| D-04 | TANK ROOM LOUVER DOOR | 1 | Tank Room |
| D-05 | GAS CABIN LOUVER DOOR | 1 | Gas Cabin |
| D-06 | MAID TOILET DOOR | 1 | Maid's Toilet |
| D-07 | ROOF DOOR | 1 | Roof |
| D-08 | KITCHEN DOOR | 1 | Dirty Kitchen |
| D-09 | MAID ROOM DOOR | 1 | Maid's Room |
| D-10 | SMP / WATER METER BOX | 1 (or 3 variants) | GF |
| D-11 | MAIN GATE | 1 | Main Gate |
| D-12 | ELV BOX | 0–1 | Service Line |
| D-13 | ELV BOX | 0–1 | ELV @ GF |
| D-14 | ELV BOX | 0–1 | ELV @ Roof |
| KITCHEN | KITCHEN CABINETS | 1 set (~30 pcs) | Kitchen |

> ⚠️ FLAG: W-06 (2250×2100) applies to a subset of villas and W-06A (2300×2100) applies to others — the split is approximately 39 villas W-06 and 70 villas W-06A per the 53-villa production data. This split aligns with villa type D1/D2/D3 differences. The BOM must branch by villa type for these marks.

> ⚠️ FLAG: W-11 appears in only 11 of 53 villas in the fabrication plan (quantity 11 for "FF — LIVING ROOM"). This is a low-frequency mark that appears in a specific villa type only.

---

## 6. Quotation Format

**Source:** window templates.pdf — Installux Gulf Estimate B-4190/00 (M)

This is a supplier quotation from Installux Gulf to UWA. It shows the format UWA should use when capturing supplier quotes and also the structure UWA uses when quoting to its client (AHK Contracting).

### Quotation Header Fields

| Field | Description | Example |
|-------|-------------|---------|
| Estimate No | Supplier quote reference | B-4190/00 (M) |
| Reference | Project name | 220 VILLAS |
| Project followed by | Account manager name | Mustafa Hasan |
| Date | Quotation date | 02/11/2026 |
| Supplier name | — | INSTALLUX GULF |
| Supplier address | P.O. Box, city | P O Box 10229, Manama, Bahrain |
| Customer No | Buyer account number | (blank in extract) |
| N° Assurance | Insurance reference number | (blank in extract) |
| Phone, Fax, Email | Contact details | (blank in extract) |
| Page | Pagination | Page 1/10 |

### Per Line Item Fields

| Field | Description | Example |
|-------|-------------|---------|
| Mark | Unit identifier | D04, W01 |
| Model | Manufacturer system code | G55PF2, G26PC32 |
| Finish | Surface coating | BRIGHT POWDERCOATING (gloss 85%) |
| Description | Product type & configuration | INWARD OPENING FRENCH DOOR, 2 LEAVES, ESPACE 50 |
| Qty | Quantity ordered | 220 |
| Pu HT | Unit price excl. tax (BHD) | 78.59 |
| Total HT | Total excl. tax (BHD) = Qty × Pu HT | BHD 17,289.80 |
| Dimensions (L × H) | Frame outer dimensions (mm) | 1600 × 1900 |
| Infill count × type | Glass panel qty, type, size | 440 × LOUVR : LOUVERS PLADES (WxH: 672×1751) |

### Installux System Model Code Reference

| Model Code | System Name | Configuration |
|------------|------------|---------------|
| G55PF2 | Espace 50 | Inward Opening French Door, 2 Leaves |
| G55FF1 | Espace 50 | Inward Opening Window, 1 Leaf |
| G55EFP1 | Espace 50 | Low-Traffic Door, 1 Leaf |
| G55FF2 | Espace 50 | Inward Opening Window, 2 Leaves |
| G55S | Espace 50 | Combined Frame (Fixed panels, various configurations) |
| G55FX | Espace 50 | Fixed Frame, 1 Pane |
| G55FS | Espace 50 | Bottom-Hung Window |
| G26PC32 | Galaxie 26 | Sliding Door, 3 Leaves / 2 Rails |
| G26PC22 | Galaxie 26 | Sliding Door, 2 Leaves / 2 Rails |

> ⚠️ FLAG: Two distinct aluminium systems are used: "Espace 50" (Espace series, G55) for fixed/opening windows and doors, and "Galaxie 26" (G26) for sliding doors (W-05, W-06). The sliding door profiles (Galaxie 26) likely use different profile codes from the E1200/E2000 series profiles listed in the procurement report. The E1200-series profiles are Espace 50; the Galaxie 26 sliding profiles (rails, stiles, transoms) are not explicitly listed in the procurement report and may be budgeted under different codes or purchased as sets. This is a data gap that needs clarification.

---

## 7. Cost Estimation Structure

**Source:** 57 Villa & 73 Villa Procurement Tracking Reports

### Category Hierarchy

```
TOTAL PROJECT MATERIAL COST
├── ALUMINIUM PROFILES
│   ├── E1201 L FRAME
│   ├── E1200 L FRAME
│   ├── E1208 L FRAME DOOR
│   ├── E1222 TRANSOM 44.7mm
│   ├── E1224 DOOR SKIRTING 39.7mm
│   ├── E1250 TRANSOM
│   ├── E1230 WINDOW SASH
│   ├── E1237 DOOR SASH INSIDE
│   ├── E1238 DOOR SASH OUTSIDE
│   ├── E1412 GLAZING BEAD
│   ├── E1413 GLAZING BEAD
│   ├── E2060 ALL ROUND FRAME
│   ├── E2043 ALL ROUND FLY SCREEN
│   ├── E2080 COVER JOINT CASING
│   ├── E2081 BOTTOM SASH 24MM
│   ├── E2082 CENTRAL SASH 24MM
│   ├── 2075 CORNER JOINT
│   ├── 1417 CORNER JOINT 37MM
│   ├── 11598 Z LOUVER
│   ├── 10617 40×20 CHANNEL
│   ├── 20435 TUBE 100×50×1.8MM
│   ├── [other profiles 10307, 11360, 25978, 22421, 28456, 10368, 20253, 2044]
│   └── POWDERCOATING (total weight kg × BHD 0.125)
│
├── ACCESSORIES
│   ├── Hardware (hinges, handles, locks, closers, bolts, catches, stay arms)
│   ├── Sliding hardware (rollers, allenkeys)
│   ├── Fly screen components (screen mesh, rollers, gaskets)
│   ├── Gaskets (fix, glazing, lip, strip)
│   ├── Caps and plugs (side end caps, dust plugs, water caps)
│   └── Protection (tape, brush)
│
├── GLASS
│   ├── GL1 — SQM × BHD 15.000
│   └── GL2 — SQM × BHD 16.000
│
└── CONSUMABLES
    ├── Machine screws (3×16 3/4", 3×16 2.5")
    ├── Rivets (4×12)
    ├── Fixing screws (10×4", 8×3/4" SCSK)
    ├── Rawl plugs (6×40)
    └── Sealant — Silicon (champagne, black)
```

### Calculation Formulas

| Column | Formula | Description |
|--------|---------|-------------|
| Budget Amount | c = a × b | Budget Qty × Budget Rate |
| Purchased Amount | f = d × e | Purchased Qty × Purchased Rate |
| Balance Amount | i = g × h | Balance Qty × Balance Rate |
| Cumulative Qty | j = d + g | Purchased + Balance |
| Weighted Avg Rate | k = i / j | Balance Amount ÷ Cumulative Qty |
| Total Committed | l = f + i | Purchased Amount + Balance Amount |
| Qty Variance | m = j − a | Cumulative Qty − Budget Qty (positive = over-ordered) |
| Amount Variance | n = c − i | Budget Amount − Balance Amount (positive = under-spent) |

### Total Weight Calculation
Total aluminium weight (kg) = Σ (Quantity_bars × Weight_g_per_m × Bar_Length_m) / 1000

This total weight is used to calculate powdercoating cost.

> ⚠️ FLAG: No overhead, profit margin, or labour mark-up line items are present in the procurement report. The procurement report captures only material cost. The full project cost estimate (including labour, overhead, and margin) is not contained in any reference document provided. This is a critical missing data gap for the quotation module.

---

## 8. Labour Cost Structure

**Source:** No dedicated labour cost document was provided. Inferences drawn from the SOA payables document and the pending management review file.

> ⚠️ FLAG: No labour rate card, designation list, or labour cost calculation document was provided in the reference hub. The labour cost structure for the ERP cannot be fully specified from available data. The following is inferred from context.

### What Is Known

From the SOA payables file:
- Monthly salary line: BHD 1,800 (March 2026), labelled "SALARY — MARCH", due 25.03.2026
- This is a single payroll line — likely a summary entry or a single employee's salary

From the pending management review:
- Identified roles needed: Site Engineer, Site Supervisor, Store-keeper (currently unfilled)
- Worker shortage is flagged as "High" priority
- Work plans and progress reports are required by management

From PPM/operations context:
- Named individuals: Mr. Prasad (factory/operations manager), Mr. Loganathan (driver), Mr. Anurag (Admin UWW/UWA)
- UWA is the aluminium division; operates out of Askar Factory

### Recommended Labour Cost Fields (to confirm with UWA)

| Field | Type | Description |
|-------|------|-------------|
| employee_id | string | Internal staff ID |
| designation | string | Role (Fabricator, Installer, Supervisor, Site Engineer, Storekeeper, Driver, Admin) |
| category | enum | Factory / Site / Office |
| daily_rate | decimal (BHD) | Daily wage rate |
| monthly_rate | decimal (BHD) | Monthly salary |
| allocated_project | FK | Which project this person's hours are charged to |
| attendance_date | date | Daily attendance record |

> ⚠️ FLAG: The BHD 1,800 payroll entry in the SOA likely represents a partial or summary payroll figure, not the total company payroll. The actual total monthly labour cost for UWA is unknown from these documents and must be obtained directly from UWA management.

---

## 9. Installation Tracking Structure

**Source:** INSTALLATION STATUS REPORT.pdf, Fabrication & Installation Target Plan

### Report Header Fields

| Field | Value |
|-------|-------|
| Company | UNION WORLD ALUMINIUM |
| Project | Project name (e.g. "16ASST 221 VILLAS AT AL WASEM") |
| Subject | INSTALLATION STATUS & COMPLETION DATE |

### Per-Villa Row Data Model

```
installation_record:
  villa_no            integer       (villa number within project)
  villa_type          string        (D1, D2, D3…)
  garage_orientation  enum          (Left, Right)
  report_date         date          (date of status update)
  completion_date     date          (target or actual completion)
  remarks             text

  per_unit_status:
    mark              string        (e.g. "W-01", "D-07")
    dimension_variant string        (e.g. "1400×5600", "1100×2000")
    status            enum          (R, Q, O, blank)
```

### Status Code Meanings

| Code | Meaning |
|------|---------|
| R | Ready / Installed (work complete, ready for inspection) |
| Q | Queued (fabricated, pending installation) |
| O | Not applicable (this mark does not exist in this villa, or zero quantity) |
| (blank) | Not yet started / not yet due |

### Column Groups in Installation Status Report

The report is structured as a horizontal grid with villa rows and window/door columns. The columns are grouped by floor/area:

**Garage:**
W-01 (1400×5600), W-01 (1400×5601), W-02B (600×800)

**Ground Floor:**
W-03 (Dining, 2200×2000), W-04 (D Kitchen, 1200×1200), W-06 (M Bedroom, 2200×2000 or 2600×2100 with shutter), W-05 (Living, 3500×2300), W-06A (M Bedroom, 2300×2100 shutter variant)

**First Floor:**
W-08 (Staircase, 600×3100), W-09 (M Bedroom), W-09A (Bedrooms 1&2, 1300×1750), W-09A (1300×1350), W-11 (Bedrooms 1&2, 1000×1750, 1400×2000, 1200×2000, 1100×2000), W-02 (Staircase, 600×800)

**Upper/Roof:**
W-09 (M Bedroom), W-09A (600×200), W-09A (300×400), W-08 (M Bedroom, 600×3100 shutter), W-02 (2300×2100 shutter)

**Doors:**
W-02A, W-07 (Guest/FF Toilet), W-10 (Store/Maid pump room, 800×2100, 1000×2000), D4 (Tank Room), D5 (Gas Room, 600×2000), D-06 (Roof Toilet), D7 (Roof Exit), D8 (Kitchen, 1000×2300), D9 (Maid Room, 900×2100), D10 (Water M.Box 1140×1140), D10 (Water M.Box 1100×1800), D10 (Water M.Box 300×300), D11 (Main Gate, 1400×1600), D12 (SMB Box, 900×1100), D13 (400×400), D14 (400×400)

> ⚠️ FLAG: W-01 appears twice in the installation report with dimensions "1400×5600" and "1400×5601" — the second dimension (5601) is almost certainly a typo for 5600. The ERP should validate dimension consistency.

> ⚠️ FLAG: W-10 is listed under the door section in the installation report with dimensions "800×2100 / 1000×2000" which matches D-07 (Roof Door) dimensions, not the 600×1200 Roof Toilet window from the Installux template. This is a labelling anomaly. The installation report's W-10 column header shows "Store/Maid pump room" as the location — which conflicts with "Roof Toilet" in the fabrication plan. Requires clarification with UWA.

### Completion Date Tracking

The installation report shows target completion **15/03/2026** for all villas in the second batch. The system should support:
- Per-batch target completion date
- Per-villa actual completion date
- Per-unit (window/door mark) actual installation date
- Snagging status separate from installation status
- Pending glazing status separate from frame installation status

---

## 10. Procurement Tracking Structure

**Source:** 57 Villa Procurement Tracking Report, 73 Villa Procurement Tracking Report

### Report Identity Fields

| Field | Description |
|-------|-------------|
| Company | UNION WORLD ALUMINIUM |
| Project | Full project name |
| Client | AHK Contracting |
| Consultant | Middle East Architects |
| Batch description | "Procurement Tracking & Status Update for [N] Villas" |

### Line Item Data Model

```
procurement_line_item:
  sl_no                integer
  item_code            string         (e.g. "E1201", "1125 TW", "GL1")
  item_description     string         (e.g. "L FRAME", "D.HINGES TAIWAN")
  weight_g_per_m       decimal        (aluminium profiles only — g/m)
  bar_length_m         decimal        (aluminium profiles only — e.g. 6.0 or 6.4)
  total_weight_kg      decimal        (computed: budget_qty × weight_g_per_m × bar_length_m / 1000)
  unit                 enum           (NOS, PCS, MTR, PAIR, SQM, M2, SET, ROLL, kg)
  category             enum           (ALUMINIUM_PROFILES, ACCESSORIES, GLASS, CONSUMABLES)
  remarks              text

  budget_qty           decimal        (column a)
  budget_rate          decimal        (column b, BHD)
  budget_amount        decimal        (column c = a × b, BHD) — computed

  purchased_qty        decimal        (column d)
  purchased_rate       decimal        (column e, BHD)
  purchased_amount     decimal        (column f = d × e, BHD) — computed

  balance_qty          decimal        (column g)
  balance_rate         decimal        (column h, BHD)
  balance_amount       decimal        (column i = g × h, BHD) — computed

  cumulative_qty       decimal        (column j = d + g) — computed
  weighted_avg_rate    decimal        (column k = i / j) — computed
  cumulative_amount    decimal        (column l = f + i, BHD) — computed
  qty_variance         decimal        (column m = j − a) — computed
  amount_variance      decimal        (column n = c − i, BHD) — computed
```

### Batch and Project Structure

- Each procurement report covers a **batch** of villas (57, 73, etc.)
- Batches aggregate to the full project (206 villas)
- Each batch can have its own purchased quantities and rates
- "Cumulative for Project" (columns j, k, l) track totals spanning multiple batches
- "Balance to Purchase" (column g) is the remaining quantity needed to finish the current batch

### Category Subtotal Rows
The report has subtotal rows at the end of each category section (ALUMINIUM PROFILES, ACCESSORIES, GLASS, CONSUMABLES) and a grand total row labelled **TOTAL MATERIAL COST**.

### Purchase Order Reference Numbers
Format observed: `UWA-[3-digit supplier code]-[3-digit sequence]`
Examples: UWA-007-021, UWA-007-023, UWA-002-019, UWA-MT-001-003

The "MT" prefix in UWA-MT-001-003 may indicate a maintenance purchase order series separate from material supply POs.

---

## 11. Production Tracking Structure

**Source:** Sequence-Wise Production Status Report, Fabrication & Installation Target Plan

### Report Identity Fields

| Field | Value |
|-------|-------|
| Company | Union World Aluminium |
| Client | AHK Contracting |
| Project | Khadr Gardens — 206 Villas at Diyar al Muharaq |
| Subject | Production Report — Unit/Sequence Wise (Aluminium Units for 130 Villas) |
| Report Date | 08.02.2026 |

### Production Stages for Aluminium Window/Door Frames

1. **CUTTING** — profiles cut to required lengths
2. **MILLING** — profile ends milled to precise angles/dimensions
3. **PUNCHING** — holes punched for hardware, drainage, fixings
4. **CRIMPING / FABRICATION** — frame corners assembled (corner joints, crimped)
5. **CLIP / GASKET FIXING** — seals, gaskets, glazing clips installed
6. **DELIVERY STATUS** — fabricated unit dispatched from factory to site
7. **INSTALLATION STATUS** — unit installed in the villa opening
8. **SNAGGING STATUS** — post-installation inspection and defect rectification

### Production Stages for Kitchen Cabinets (separate track)

1. **CUTTING** — sheet cutting (aluminium composite or similar panel)
2. **GLASS CLEANING & FIXING** — if glass components are included
3. **SHEET CUTTING** — secondary sheet cut
4. **PUNCHING / MILLING** — edge preparation
5. **CRIMPING / FABRICATION** — assembly
6. **DELIVERY STATUS** — dispatched to site
7. **INSTALLATION STATUS** — installed
8. **SNAGGING STATUS** — inspection

### Production Record Data Model

```
production_record:
  mark                    string        (e.g. "W1", "D6", "KITCHEN")
  item_description        string        (e.g. "4 PANEL FIXED WINDOW")
  project_id              FK
  batch_id                FK            (which batch of villas this covers)
  qty_for_batch           integer       (total target quantity for this batch)
  qty_released_production integer       (qty issued to factory floor so far)

  stage_cutting           integer       (qty completed at cutting)
  stage_milling           integer       (qty completed at milling; "NA" if N/A)
  stage_punching          integer       (qty completed at punching; "NA" if N/A)
  stage_fabrication       integer       (qty completed at crimping/fabrication)
  stage_clip_gasket       integer       (qty completed at clip/gasket fixing; "NA" if N/A)
  stage_delivery          integer       (qty delivered to site)
  stage_installation      integer       (qty installed)
  stage_snagging          integer       (qty snagged/cleared; "O" = all clear)

  remarks                 text
```

### Status Values

| Value | Meaning |
|-------|---------|
| integer (e.g. 53, 73) | Quantity completed at that stage |
| O | Zero / Not applicable / All complete (stage not required for this item type) |
| NA | Not applicable (stage does not exist in the workflow for this item) |

### Production Quantities for 53-Villa March 2026 Target

| Mark | Description | Target | Fabrication Status | Installation Status |
|------|-------------|--------|-------------------|---------------------|
| W-01 | 4-PANEL FIXED WINDOW | 53 | 73 | 53 |
| W-02 (×2) | BOTTOM-HUNG WINDOW | 95 | 93 | 93 |
| W-02A | BOTTOM-HUNG WINDOW | 53 | 53 | 53 |
| W-02B | FIXED WINDOW | 53 | 53 | 53 |
| W-03 | 2-PANEL FIXED WINDOW | 53 | 53 | 53 |
| W-04 | 2-PANEL FIXED WINDOW | 53 | 53 | 53 |
| W-05 | 3-PANEL SLIDING DOOR | 53 | 53 | 53 |
| W-05(S) | SLIDING SHUTTERS | 106 | 159 | 159 |
| W-06 | 2-PANEL SLIDING DOOR | 39 | O (0) | O (0) |
| W-06(S) | SLIDING SHUTTERS | 78 | O (0) | O (0) |
| W-06A | 2-PANEL SLIDING DOOR | 70 | 53 | 53 |
| W-06A(S) | SLIDING SHUTTERS | 140 | 106 | 106 |
| W-07 | 2-PANEL FIXED WINDOW | 50 | 76 | 53 |
| W-08(TOP) | 3-PANEL FIXED WINDOW | 53 | 73 | 53 |
| W-08(BOT) | 3-PANEL FIXED WINDOW | 53 | 73 | 53 |
| W-09 | 2-PANEL FIXED WINDOW | 53 | 53 | 53 |
| W-09A | 2-PANEL SLIDING WINDOW | 53 | 106 | 106 |
| W-09A(S) | SLIDING SHUTTERS | 106 | 106 | 106 |
| W-10 | BOTTOM-HUNG WINDOW | 53 | 53 | 53 |
| W-11 | 2-PANEL FIXED WINDOW | 11 | 11 | 11 |
| D-04 | TANK ROOM LOUVER DOOR | 53 | 35 | 10 |
| D-05 | GAS CABIN LOUVER DOOR | 53 | 35 | 10 |
| D-06 | MAID TOILET DOOR | 53 | 53 | 48 |
| D-07 | ROOF DOOR | 53 | 53 | 48 |
| D-08 | KITCHEN DOOR | 53 | 53 | 48 |
| D-09 | MAID ROOM DOOR | 53 | 53 | 48 |
| D-10 | SMP BOX | 53 | 73 | 53 |
| D-11 | MAIN GATE | 53 | 53 | 53 |
| D-12 | ELV BOX (Service) | 53 | O (0) | O (0) |
| D-13 | ELV BOX (GF) | 53 | O (0) | O (0) |
| D-14 | ELV BOX (Roof) | 53 | O (0) | O (0) |
| KITCHEN | KITCHEN CABINETS | 53 villas / 253 pcs | 30 villas / 23 villas installed | — |

> ⚠️ FLAG: W-06 shows zero production ("O") for the 53-villa batch. This confirms that W-06 (2250×2100 sliding door) is specific to a villa type not present in this batch. The production system must support conditional line items based on villa type.

> ⚠️ FLAG: D-04 and D-05 (louver doors) show 35 fabricated but only 10 installed — the lowest installation rate in the batch. Site access to tank rooms and gas cabins may be the bottleneck. Production tracking must flag units that are fabricated but not yet installed for over a defined period.

> ⚠️ FLAG: D-12, D-13, D-14 (ELV boxes) all show "O" (zero production). These are likely excluded from UWA's aluminium scope or deferred. They should be marked as "Scope exclusion" in the ERP rather than "Not started".

---

## 12. Payment / Statement of Account Structure

**Source:** UWA - SOA - PAYABLES - MARCH 2026 (12.03.2026).pdf

This is a **Payables SOA** — money UWA owes to external suppliers. It is a company-internal document showing the cash position.

### Document Header Fields

| Field | Value |
|-------|-------|
| Document Title | UWA - SOA - PAYABLES - [MONTH] [YEAR] |
| Date of Report | 12.03.2026 |
| Prepared by | Mr. Anurag, Admin — UWW/UWA |
| Signed date | 15.03.2026 |

### SOA Line Item Fields

| Field | Description |
|-------|-------------|
| SL NO. | Sequential line number |
| PARTY | Supplier / payee name |
| DATE | Invoice date or due date |
| AMOUNT | Amount payable this transaction (BHD) |
| REF | Purchase order or transaction reference (e.g. "UWA-007-021" or "PETTY CASH") |
| TOTAL PAYABLES | Running cumulative total of all payables listed (BHD) |
| ACTION | Payment instruction (e.g. "TO BE RELEASE") |
| BALANCE | Running bank balance after applying this payment (BHD) |

### March 2026 Payables Register

| Sl | Party | Date | Amount (BHD) | Ref | Cumulative Total (BHD) | Balance After (BHD) |
|----|-------|------|-------------|-----|------------------------|---------------------|
| 1 | SALARY — MARCH | 25.03.2026 | 1,800.000 | — | 1,800.000 | 2,017.798 |
| 2 | NIBRAZ ELECTRICAL WORKSHOP | 08.03.2026 | 81.400 | UWA-MT-001-003 | 1,881.400 | 1,936.398 |
| 3 | EMINENCE HARDWARE TRADING | 17.02.2026 | 6.932 | PETTY CASH | 1,888.332 | 1,929.466 |
| 4 | DOOR TECH INTERNATIONAL TRADING | 17.02.2026 | 121.000 | — | 2,009.332 | 1,808.466 |
| 5 | AL SHABAN MACHINERY REPAIRING | 12.03.2026 | 29.876 | PETTY CASH | 2,039.208 | 1,778.590 |
| 6 | DANUBE BUILDING MATERIALS | 03.02.2026 | 2,832.500 | UWA-007-021 | 4,871.708 | −1,053.910 |
| 7 | AL MADEENA TOWER TRADING | 03.02.2026 | 4,679.250 | UWA-007-023 | 9,550.958 | −5,733.160 |
| 8 | AK GENERAL TRADE | 03.02.2026 | 5,019.250 | UWA-002-019 | 14,570.208 | −10,752.410 |
| 9 | AK GENERAL TRADE | 03.02.2026 | 5,019.250 | UWA-002-019 | 19,589.458 | −15,771.660 |
| — | **ACCOUNTS BALANCE** | — | **3,817.798** | — | **19,589.458** | **−15,771.660** |

### Key SOA Observations

1. **Opening balance** (before any payments): BHD 3,817.798 (shown as "Accounts Balance" in footer)
2. **Total payables**: BHD 19,589.458
3. **Net position**: −BHD 15,771.660 (cash shortfall; funding needed)
4. All entries marked **"TO BE RELEASE"** — none have been paid as of the report date

> ⚠️ FLAG: The running balance goes negative from entry 6 onwards (after paying salary + small bills, there is BHD 1,778.59 left; the BHD 2,832.50 Danube payment pushes it to −BHD 1,053.91). This is a critical cash flow situation. The ERP must display a running balance in the payables register and highlight entries where the balance would go negative, requiring management action before release.

> ⚠️ FLAG: AK General Trade appears at entries 8 and 9 with identical dates (03.02.2026), same reference (UWA-002-019), and same amount (BHD 5,019.250). This may be two invoices under the same PO number, or a duplicate entry error. The ERP should warn if the same PO reference + amount appears more than once.

> ⚠️ FLAG: Three payables (EMINENCE HARDWARE TRADING and AL SHABAN MACHINERY REPAIRING) are marked "PETTY CASH" as the reference. These are petty cash expenditures. The ERP must support both PO-linked payments and petty cash payments as separate ref types.

### Transaction Reference Types
| Ref Type | Example | Description |
|----------|---------|-------------|
| PO Reference | UWA-007-021 | Formal purchase order |
| Maintenance PO | UWA-MT-001-003 | Maintenance-category purchase order |
| PETTY CASH | PETTY CASH | Cash purchase, no formal PO |
| — (blank) | — | No reference assigned |

---

## 13. PPM Report Structure

**Source:** PPM Report.xlsx

PPM = **Plant, Property & Machinery** maintenance report. This tracks vehicle and equipment complaints, accidents, breakdowns, and preventive maintenance across all UWA group companies.

### Report Scope
- Covers: AHKC (AHK Contracting), UWB (Union World Building), UWW (Union World Wood), UWA (Union World Aluminium)
- The extracted data is primarily under "UWB" (Union World Building) scope
- 67 recorded entries as of March 2026

> ⚠️ FLAG: The PPM report is a **group-level** document covering all four companies. The ERP must scope assets and maintenance records per company division. Currently no UWA-specific PPM records were in the extracted data — all entries show Site/Department as "UWB". UWA may maintain assets separately.

### PPM Line Item Data Model

```
ppm_record:
  su_no                   integer       (sequential record number)
  asset_id                string        (registration no or asset code e.g. "UWB-DLG-001")
  vehicle_type            string        (Pick Up, Saloon Car, Dumper Truck, etc.)
  description             string        (full name, e.g. "MITSUBISHI PICK UP 305048")
  site_department         string        (company division, e.g. "UWB")
  ppm_type                enum          (Complaint, Preventive Maintenance, Breakdown, Accident, Electrical)
  reported_date           date
  reported_km             integer       (odometer reading — vehicles only)
  issue_category          enum          (AC, Electrical, Body, Accident, Tyres, Oil Service, Filter, Engine, etc.)
  issue_description       text
  status                  string        (e.g. "To be take quotation for approval", "Under Repairing", "Non repairable", "Planned")
  remarks                 text
  timeline                text/date     (target resolution date or description)
```

### Asset ID Format

| Prefix | Asset Category | Example |
|--------|---------------|---------|
| (numeric only, e.g. 305048, 96748) | Vehicle with Bahrain plate number | 305048 |
| UWB-DLG-XXX | Diesel Generator | UWB-DLG-001 |
| UWB-PLG-XXX | Petrol Generator | UWB-PLG-001 |
| UWB-TWL-XXX | Tower Light | UWB-TWL-001 |
| UWB-WLD-XXX | Welding Machine | UWB-WLD-001 |
| UWB-SAW-XXX | Circular Saw | UWB-SAW-001 |
| UWB-GDR-XXX | Grinder | UWB-GDR-001 |
| UWB-DRT-XXX | Driller Tightener | UWB-DRT-001 |
| UWB-GLM-XXX | Glue Mixer | UWB-GLM-007 |
| UWB-DRL-XXX | Driller Hilty | UWB-DRL-004 |
| UWB-TST-XXX | Survey Instrument (Dumbi Level) | UWB-TST-001 |
| UWB-DMP-XXX | Dumbi Level | UWB-DMP-001 |
| UWB-COP-XXX | Copier | UWB-COP-001 |
| UWB-WTP-XXX | Water Pump | UWB-WTP-001 |

### PPM Type / Issue Category Reference

**PPM Types:**
- Complaint (operational problem reported)
- Preventive Maintenance (scheduled service)
- Breakdown (total failure)
- Accident (vehicle damage)
- Electrical (electrical fault)

**Issue Categories:**
- AC / Electrical / Body Damage / Tyres / Oil Service / Filter / Engine / Battery / Service

### Vehicle Fleet Summary (UWB, March 2026)

| Asset | Type | Key Issues |
|-------|------|-----------|
| 305048 | Mitsubishi Pick Up | AC not cooling |
| 304819 | Mitsubishi Pick Up (2016) | ABS warning light, AC not cooling |
| 96719 | Mitsubishi Pick Up | Seat cover damaged |
| 96748 | MG Saloon Car | Tail lamp fault, all 4 tyres need replacement |
| 96734 | MG Saloon Car | Headlight scratch, body scratches (accident, approved for repair before 14th) |
| 64709 | Mitsubishi Fuso Dumper Truck | Indicator damage, door scratch (accident) |
| 321921 | Mitsubishi Pick Up | Oil service overdue, AC not cooling |
| 71978 | Mitsubishi Canter 6-Wheeler | Door hanging issue, spare tyre replacement |
| 201553 | Toyota Hiace Mini Bus | Air filter sensor fault (smoke), side door cover damaged |
| 11026 | JLG Telehandler | Non-repairable steering oil leak, tyre damaged |

### Equipment Status Summary (UWB, March 2026)

| Category | Total Count | Non-Repairable | Under Service | Operational Issue |
|----------|-------------|---------------|---------------|------------------|
| Diesel Generators | 2 | 0 | 1 (UWB-DLG-001) | 1 (stopping failure) |
| Petrol Generators | 3 | 0 | 3 | — |
| Tower Lights | 2 | 0 | 2 (key missing) | — |
| Circular Saws | 10+ | 3 | 7 | — |
| Grinders | 9+ | 3 | 5 | — |
| Glue Mixers | 2 | 0 | 2 | — |
| Driller Hilty | 3 | 0 | 3 | — |
| Water Pumps | 9 | 0 | 0 | 9 (all not working) |

> ⚠️ FLAG: 9 water pumps (4× 0.5HP and 5× 1HP) are all listed as "Not working — Need to be check Mr. Prasad". This is a significant operational risk. The ERP should allow bulk status updates for groups of similar assets.

> ⚠️ FLAG: Multiple power tools are classified "Non repairable" (3 saws, 3 grinders) with no replacement action recorded. The PPM system should trigger a procurement request when an asset is marked non-repairable.

---

## 14. Pending Management Review Structure

**Source:** List of pending - Management review and approval - UWA.xlsx

This is an action tracker for UWA factory operational issues requiring management decisions/approvals.

### Document Header

| Field | Value |
|-------|-------|
| Title | PENDING POINTS — UNION WORLD ALUMINIUM (ASKAR FACTORY) |
| Sheet Name | UWA |
| Location | Askar Factory, Bahrain |

### Field Structure

| Field | Type | Description |
|-------|------|-------------|
| SI NO | integer | Sequential row number |
| Project / Division | string | Company (all = "UWA" in this sheet) |
| Start / Requested Date | date | When the issue was first raised |
| Agenda / Task Description | text | What needs to be done |
| Purpose | text | Business justification |
| Assigned by | string | Requestor (Manager / Admin) |
| Status | enum | Current state (In Progress / Completed / Pending) |
| Priority | enum | High / Medium / Low |
| End Date | date | Target resolution date |
| Remarks | text | Current update / next step |

### Open Pending Items (March 2026)

| SI | Category | Task Summary | End Date | Remarks |
|----|----------|-------------|----------|---------|
| 1 | Workforce | Shortage of workers | 15/03/2026 | Work plan & report required for management review |
| 2 | Logistics | Permanent driver + 6-Wheeler truck | 31/03/2026 | Price comparison submitted, awaiting management approval |
| 3 | Inventory | Factory store management & material flow (permanent storekeeper) | 31/03/2026 | Storekeeper to be hired; stock register system required |
| 4 | HR | Uniforms for workers and supervisors | 31/03/2026 | Quotations/samples submitted, follow-up required |
| 5 | Facility | Storage capacity improvement | 31/03/2026 | Proposal for dispatching area storage awaiting approval |
| 6 | Equipment | New double-head cutter machine | 19/03/2026 | Need quotation + comparison; funding to be arranged |
| 7 | Facility | Locks for tool storage drawers | 15/03/2026 | Petty cash purchase |
| 8 | Facility | Factory roof leakage | 08/03/2026 | Roofing contractor follow-up required |
| 9 | Strategy | Company development plan | 15/03/2026 | Future project management planning |
| 10 | HR | Hire site engineer, supervisor, storekeeper | 05/04/2026 | Storekeeper finalization most urgent |
| 11 | Equipment | Air compressor on UWA production line | 15/03/2026 | Coordinate with UWB Admin for technician |
| 12 | Equipment | Factory machinery capacity increase | 05/04/2026 | Pending development plan approval |

### Key Observations for ERP Design

1. **Inventory module is explicitly required** (item 3): "maintain inventory & stock register by system" — direct request for an ERP inventory module
2. **Approval workflow** is needed (items 2, 4, 5, 6): comparisons and proposals submitted for management approval
3. **Work plan module** is needed (item 1): work plans must be submitted and reviewed
4. **Procurement workflow** spans: requirement → comparison → approval → purchase order
5. **HR module** basics needed: headcount, roles, uniform/equipment allocation
6. The "Comparison" document type (items 2, 6) is a formal quote comparison requiring management sign-off before any purchase — this is a key business process to model in the ERP

> ⚠️ FLAG: Item 9 ("Company development plan not yet prepared") suggests UWA is in an active growth phase with processes still being formalised. The ERP should be designed to accommodate evolving workflows and new departments/roles being added.

> ⚠️ FLAG: All 12 items show Status = "In Progress" and Priority = "High" — there is no "Completed" item in this document. This may indicate the file only captures open items (completed items removed), or that nothing has been resolved. The ERP should distinguish between a filtered view (open only) and a complete log.

---

## 15. Cross-Cutting ERP Observations

### Projects Active at UWA (March 2026)

| Reference | Project Name | Client | Location | Total Villas |
|-----------|-------------|--------|----------|-------------|
| Khadr Gardens | Khadr Gardens on Asset 13A — 206 Villas at Diyar al Muharaq | AHK Contracting | Diyar al Muharaq | 206 |
| 16ASST | 16ASST — 221 Villas at Al Wasem | (not specified in docs) | Al Wasem, Bahrain | 221 |
| B-4190 | 220 Villas (Installux quotation reference) | (not specified) | (not specified) | 220 |

> ⚠️ FLAG: Three projects are referenced. "B-4190/220 Villas" may be the same as Khadr Gardens (206 villas) at a different stage, or a separate project. Confirm with UWA. At minimum two live projects are confirmed: Khadr Gardens and Al Wasem.

### Production Batch Structure (Khadr Gardens — 206 Villas)

| Batch | Villa Count | Notes |
|-------|-------------|-------|
| Batch 1 | 57 | Procurement complete (all 57 villas purchased) |
| Batch 2 | 73 | Procurement partially done (in progress) |
| Sub-target (March 2026) | 53 | Fabrication & installation target from batch 2 |
| Total covered (130) | 130 | Batches 1 + 2 (57+73=130); production report dated 08.02.2026 |
| Remaining | 76 | 206 − 130 = 76 villas yet to be batched |

> ⚠️ FLAG: The 53-villa March 2026 fabrication target is a sub-set of the 73-villa batch. The 73-villa batch is being fabricated and installed in phases, with 53 targeted for March. The remaining 20 villas from batch 2 (73−53=20) and the remaining 76 villas are in subsequent phases.

### Supplier Roster (from SOA and procurement context)

| Supplier | Role |
|----------|------|
| AK General Trade | Primary aluminium profile supplier (largest payable) |
| Al Madeena Tower Trading | Materials supplier |
| Danube Building Materials | Building materials (likely glass, silicon) |
| Door Tech International Trading | Door hardware |
| Eminence Hardware Trading | Hardware accessories |
| Nibraz Electrical Workshop | Electrical maintenance |
| Al Shaban Machinery Repairing | Factory machine maintenance |
| Installux Gulf | Window/door system supplier (Espace 50, Galaxie 26) |

### Confirmed ERP Modules Required

| Module | Evidence |
|--------|---------|
| Project Management (multi-project, villa-level tracking) | Installation report, fabrication plan |
| Bill of Materials per villa type | Procurement report BOM, per-villa window schedule |
| Procurement & Purchase Orders | PO reference format UWA-XXX-XXX, procurement tracking reports |
| Inventory / Stock Register | Pending items item 3 — explicitly requested |
| Production Tracking (multi-stage) | Sequence-wise production status report |
| Installation Tracking (per-villa, per-unit) | Installation status report |
| Snagging / Defect Management | Snagging status column in production report |
| Supplier Payables / SOA | SOA payables document |
| Cash Flow / Balance View | Running balance in SOA, negative cash position |
| Asset & PPM Management | PPM Report.xlsx |
| HR / Workforce & Work Plans | Pending items items 1, 9, 10 |
| Management Approval Workflow | Pending items items 2, 4, 5, 6 |
| Petty Cash Management | "PETTY CASH" in SOA references |
| Reports & Dashboards | All documents imply reporting need |

---

*End of System Analysis Document*

*Prepared by: Claude Code (Unfold Creative Studio)*
*Sources: 9 reference files extracted from the Khadr Gardens project reference hub*
*All financial figures in Bahraini Dinar (BHD)*
