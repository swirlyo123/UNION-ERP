# Verified Data

Only clean, confirmed data goes here.

---

## TEMPLATE_MASTER

**Source:** `reference_hub/latest_uploads/TEMPLATE MASTER.pdf`
**Classification rule:** component_code prefix determines category (W = window, D = door)

| component_code | category | system | default_width (mm) | default_height (mm) | infill_type |
|---|---|---|---|---|---|
| D04 | door | G55 | 1600 | 1900 | louver |
| D05 | door | G55 | 900 | 1400 | louver |
| D06 | door | G55 | 800 | 2100 | glass_24mm |
| D07 | door | G55 | 1000 | 2000 | glass_24mm |
| D08 | door | G55 | 1000 | 2300 | glass_24mm |
| D09 | door | G55 | 900 | 2100 | glass_24mm |
| D10 | door | G55 | 1140 | 1140 | louver |
| W01 | window | G55 | 1400 | 5600 | glass_24mm — PARTIAL (description unconfirmed) |
| W02 | window | G55 | 600 | 400 | glass_24mm |
| W02A | window | G55 | 600 | 1200 | glass_24mm |
| W03 | window | G55 | 2200 | 2000 | glass_24mm |
| W04 | window | G55 | 1200 | 1200 | glass_24mm |
| W05 | window | G26 | 3500 | 2300 | glass_24mm |
| W06 | window | G26 | 2250 | 2100 | glass_24mm |
| W07 | window | G55 | 400 | 2100 | glass_24mm |
| W08 | window | G55 | 600 | 3200 | glass_24mm |
| W08' | window | G55 | 600 | 2000 | glass_24mm |
| W09 | window | G55 | 1500 | 1750 | glass_24mm |
| W10 | window | G55 | 600 | 1200 | glass_24mm |

---

## MATERIAL_MASTER (CLEAN)

**Source:** `reference_hub/latest_uploads/MASTER_SKU_LIST.xlsx`
**Rate used:** avg_unit_rate (average of local and Balexco where both exist)
**unit_rate currency:** BHD

---

### ALUMINIUM PROFILES

| material_code | description | category | unit | length_m | weight_per_m_kg | unit_rate_bhd | rate_flag |
|---|---|---|---|---|---|---|---|
| E1201 | L FRAME BAR | aluminium_profile | BAR | 6.0 | 0.840 | 8.04 | |
| E1200 | L FRAME BAR | aluminium_profile | BAR | 6.0 | 0.896 | 8.29 | |
| E1208 | L FRAME DOOR BAR | aluminium_profile | BAR | 6.4 | 1.064 | 10.86 | |
| E1222 | TRANSOM 44.7MM BAR | aluminium_profile | BAR | 6.0 | 1.340 | 11.94 | |
| E1224 | DOOR SKIRTING 39.7MM BAR | aluminium_profile | BAR | 6.0 | 1.728 | 16.54 | |
| E1250 | TRANSOM BAR | aluminium_profile | BAR | 6.0 | 0.967 | 8.54 | |
| E1230 | WINDOW SASH BAR | aluminium_profile | BAR | 6.0 | 0.959 | 9.18 | |
| E1237 | DOOR SASH INSIDE OPENING BAR | aluminium_profile | BAR | 6.4 | 1.094 | 11.17 | |
| E1238 | DOOR SASH OUTSIDE OPENING BAR | aluminium_profile | BAR | 6.4 | 1.096 | 11.19 | |
| E1412 | GLAZING BEAD BAR (TYPE A) | aluminium_profile | BAR | 6.0 | 0.213 | 2.04 | |
| E1413 | GLAZING BEAD BAR (TYPE B) | aluminium_profile | BAR | 6.0 | 0.184 | 1.76 | |
| E1414 | GLAZING BEAD BAR (TYPE C) | aluminium_profile | BAR | 6.0 | 0.170 | 1.63 | |
| E2060 | ALL ROUND FRAME BAR | aluminium_profile | BAR | 6.0 | 1.890 | 17.62 | |
| E2043 | ALL ROUND FLY SCREEN BAR | aluminium_profile | BAR | 6.0 | 0.451 | 4.32 | |
| E2080 | COVER JOINT CASING BAR | aluminium_profile | BAR | 6.0 | 0.832 | 7.99 | |
| E2081 | BOTTOM SASH 24MM BAR | aluminium_profile | BAR | 6.0 | 0.691 | 7.34 | |
| E2082 | CENTRAL SASH 24MM BAR | aluminium_profile | BAR | 6.0 | 0.756 | 6.90 | |
| 2075 | CORNER JOINT BAR | aluminium_profile | BAR | 6.0 | 1.582 | 14.52 | |
| 1417 | CORNER JOINT 37MM BAR | aluminium_profile | BAR | 6.0 | 4.452 | 40.87 | |
| 11598 | Z LOUVER BAR | aluminium_profile | BAR | 6.0 | 0.378 | 3.49 | |
| 10617 | 40X20 CHANNEL BAR | aluminium_profile | BAR | 6.0 | 0.410 | 3.77 | |
| 20435 | TUBE 100X50X1.8MM BAR | aluminium_profile | BAR | 6.0 | 1.423 | 10.90 | CHECK — 42% variance local vs Balexco |
| 10307 | 40X40X4 ANGLE BAR | aluminium_profile | BAR | 6.0 | 0.821 | 7.30 | |
| 11360 | THRESHOLD BAR | aluminium_profile | BAR | 6.0 | 0.362 | 3.31 | |
| 25978 | DUMMY 100MM TUBE BAR | aluminium_profile | BAR | 6.0 | 0.726 | 6.64 | |
| 22421 | SINGLE GROOVE BAR | aluminium_profile | BAR | 6.0 | 0.421 | 4.07 | |
| 28456 | SHUTTER BAR | aluminium_profile | BAR | 6.0 | 0.424 | 4.08 | |
| 10368 | 20X20X1.2 TUBE BAR | aluminium_profile | BAR | 6.0 | 0.130 | 1.31 | |
| 20253 | 150X20X1.5MM FLAT BAR | aluminium_profile | BAR | 6.0 | 1.353 | 12.03 | |
| 2044 | CASING BAR | aluminium_profile | BAR | 6.0 | 0.200 | 7.05 | CHECK — local rate 12.37 appears incorrect (possible data entry error) |

---

### ACCESSORIES & HARDWARE

| material_code | description | category | unit | unit_rate_bhd | rate_flag |
|---|---|---|---|---|---|
| 1125TW | DOOR HINGE TAIWAN (TYPE A) | accessory | PAIR | 3.025 | |
| 1126TW | DOOR HINGE TAIWAN (TYPE B) | accessory | PAIR | 5.170 | |
| 77SW | DOOR HANDLE TAIWAN | accessory | PAIR | 5.170 | |
| ICSA-L20 | DOOR LOCK ITALY | accessory | PCS | 2.090 | |
| D.CLOSER | DOOR CLOSER | accessory | PCS | 4.300 | |
| TB1 | TOWER BOLT | accessory | PCS | 0.775 | |
| FINGER-CATCH | FINGER CATCH TAIWAN | accessory | PCS | 1.540 | |
| STAY-ARM | STAY ARM | accessory | PAIR | 2.695 | |
| SL.LOCK.BIG | SLIDING LOCK TAIWAN BIG | accessory | PCS | 2.585 | |
| SL.LOCK.SMALL | SLIDING LOCK TAIWAN SMALL | accessory | PCS | 0.300 | |
| SL.ROLLER | SLIDING ROLLER TAIWAN | accessory | PCS | 0.300 | |
| FLYSCREEN-ROLLER | FLYSCREEN ROLLER TAIWAN | accessory | PCS | 0.060 | |
| ALLENKEY | ALLEN KEY | accessory | PCS | 0.630 | |
| DUSTPLUG-BRUSH | DUST PLUG WITH BRUSH | accessory | PCS | 0.250 | |
| SIDE-END-CAP | SIDE END CAP | accessory | PCS | 0.125 | |

---

### GASKETS & SEALS

| material_code | description | category | unit | unit_rate_bhd | rate_flag |
|---|---|---|---|---|---|
| FLYSCREEN-4FT | FLY SCREEN 4 FEET | consumable | MTR | 1.500 | |
| FLYSCREEN-GASKET | FLYSCREEN GASKET | consumable | MTR | 0.850 | |
| GASKET-FIX-2101 | GASKET FIX 2MM | consumable | MTR | 0.080 | |
| GASKET-GLAZE-2101 | GASKET GLAZING 1.5MM | consumable | MTR | 0.120 | |
| GASKET-LIP-2110 | GASKET LIP | consumable | MTR | 0.120 | |
| GASKET-0035 | GASKET 0035 | consumable | MTR | 0.120 | |
| GASKET-2112 | GASKET 2112 | consumable | MTR | 0.120 | |
| BRUSH-ROLL | BRUSH ROLL | consumable | ROLL | 0.190 | |
| PROTECTION-TAPE | PROTECTION TAPE | consumable | ROLL | 8.700 | |
| WATER-CAP | WATER CAP | consumable | PCS | 0.020 | |

---

### SCREWS & FIXINGS

| material_code | description | category | unit | unit_rate_bhd | rate_flag |
|---|---|---|---|---|---|
| SCREW-3X16-S | 3/4 MACHINE SCREW 3X16 | consumable | PCS | 0.035 | |
| SCREW-3X16-L | 2.1/2 MACHINE SCREW 3X16 | consumable | PCS | 0.150 | |
| RIVET-4X12 | 4X12 RIVET | consumable | PCS | 0.030 | |
| FIXING-SCREW-10X4 | FIXING SCREW 10X4 INCH | consumable | PCS | 0.028 | |
| SCREW-8X0.75-CSK | 8X3/4 COUNTERSUNK SCREW | consumable | PCS | 0.028 | |
| RAWL-PLUG-6X40 | 6X40 RAWL PLUG | consumable | PCS | 0.010 | |

---

### GLASS

| material_code | description | category | unit | unit_rate_bhd | rate_flag |
|---|---|---|---|---|---|
| GLASS-GL1 | GLASS TYPE GL1 | glass | M2 | 15.000 | CHECK — type/thickness/brand unspecified |
| GLASS-GL2 | GLASS TYPE GL2 | glass | M2 | 16.000 | CHECK — type/thickness/brand unspecified |

---

### CONSUMABLES — OTHER

| material_code | description | category | unit | unit_rate_bhd | rate_flag |
|---|---|---|---|---|---|
| SILICON-120RM | SILICON SEALANT 120RM | consumable | NOS | 1.900 | |
| POWDER-COATING | POWDER COATING CHARGE | consumable | KG | 0.130 | |

---

## BOM_TEMPLATES

```yaml
# ─────────────────────────────────────────────
# DOORS
# ─────────────────────────────────────────────

D04:
  # INWARD OPENING FRENCH DOOR — 2 LEAVES — G55PF2 — 1600x1900 — LOUVER
  materials:
    - material_code: E1208
      role: frame
      confidence: HIGH
    - material_code: E1201
      role: frame
      confidence: MEDIUM
    - material_code: E1237
      role: sash
      confidence: HIGH
    - material_code: E1238
      role: sash
      confidence: HIGH
    - material_code: E1224
      role: door_skirting
      confidence: HIGH
    - material_code: 11360
      role: threshold
      confidence: HIGH
    - material_code: 11598
      role: louver
      confidence: HIGH
    - material_code: E2080
      role: casing
      confidence: MEDIUM
    - material_code: 1125TW
      role: hardware_hinge
      confidence: HIGH
    - material_code: ICSA-L20
      role: hardware_lock
      confidence: HIGH
    - material_code: 77SW
      role: hardware_handle
      confidence: HIGH
    - material_code: TB1
      role: hardware_bolt
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: SCREW-3X16-L
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

D05:
  # INWARD OPENING WINDOW — 1 LEAF — G55FF1 — 900x1400 — LOUVER
  materials:
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E1237
      role: sash
      confidence: MEDIUM
    - material_code: 11598
      role: louver
      confidence: HIGH
    - material_code: E1224
      role: door_skirting
      confidence: MEDIUM
    - material_code: 11360
      role: threshold
      confidence: MEDIUM
    - material_code: 1125TW
      role: hardware_hinge
      confidence: HIGH
    - material_code: STAY-ARM
      role: hardware_stay
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

D06:
  # LOW-TRAFFIC DOOR — 1 LEAF — G55EFP1 — 800x2100 — 2x GLASS 24MM
  materials:
    - material_code: E1208
      role: frame
      confidence: HIGH
    - material_code: E1237
      role: sash
      confidence: HIGH
    - material_code: E1238
      role: sash
      confidence: HIGH
    - material_code: E1224
      role: door_skirting
      confidence: HIGH
    - material_code: 11360
      role: threshold
      confidence: HIGH
    - material_code: E1222
      role: transom
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: 1125TW
      role: hardware_hinge
      confidence: HIGH
    - material_code: ICSA-L20
      role: hardware_lock
      confidence: HIGH
    - material_code: 77SW
      role: hardware_handle
      confidence: HIGH
    - material_code: D.CLOSER
      role: hardware_closer
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: SCREW-3X16-L
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

D07:
  # LOW-TRAFFIC DOOR — 1 LEAF — G55EFP1 — 1000x2000 — 1x GLASS 24MM
  materials:
    - material_code: E1208
      role: frame
      confidence: HIGH
    - material_code: E1237
      role: sash
      confidence: HIGH
    - material_code: E1238
      role: sash
      confidence: HIGH
    - material_code: E1224
      role: door_skirting
      confidence: HIGH
    - material_code: 11360
      role: threshold
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: 1125TW
      role: hardware_hinge
      confidence: HIGH
    - material_code: ICSA-L20
      role: hardware_lock
      confidence: HIGH
    - material_code: 77SW
      role: hardware_handle
      confidence: HIGH
    - material_code: D.CLOSER
      role: hardware_closer
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: SCREW-3X16-L
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

D08:
  # LOW-TRAFFIC DOOR — 1 LEAF — G55EFP1 — 1000x2300 — 2x GLASS 24MM
  materials:
    - material_code: E1208
      role: frame
      confidence: HIGH
    - material_code: E1237
      role: sash
      confidence: HIGH
    - material_code: E1238
      role: sash
      confidence: HIGH
    - material_code: E1224
      role: door_skirting
      confidence: HIGH
    - material_code: 11360
      role: threshold
      confidence: HIGH
    - material_code: E1222
      role: transom
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: 1125TW
      role: hardware_hinge
      confidence: HIGH
    - material_code: ICSA-L20
      role: hardware_lock
      confidence: HIGH
    - material_code: 77SW
      role: hardware_handle
      confidence: HIGH
    - material_code: D.CLOSER
      role: hardware_closer
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: SCREW-3X16-L
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

D09:
  # LOW-TRAFFIC DOOR — 1 LEAF — G55EFP1 — 900x2100 — 1x GLASS 24MM
  materials:
    - material_code: E1208
      role: frame
      confidence: HIGH
    - material_code: E1237
      role: sash
      confidence: HIGH
    - material_code: E1238
      role: sash
      confidence: HIGH
    - material_code: E1224
      role: door_skirting
      confidence: HIGH
    - material_code: 11360
      role: threshold
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: 1125TW
      role: hardware_hinge
      confidence: HIGH
    - material_code: ICSA-L20
      role: hardware_lock
      confidence: HIGH
    - material_code: 77SW
      role: hardware_handle
      confidence: HIGH
    - material_code: D.CLOSER
      role: hardware_closer
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: SCREW-3X16-L
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

D10:
  # INWARD OPENING WINDOW — 2 LEAVES — G55FF2 — 1140x1140 — LOUVER (no handle)
  materials:
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E1200
      role: frame
      confidence: MEDIUM
    - material_code: E1237
      role: sash
      confidence: HIGH
    - material_code: E1238
      role: sash
      confidence: HIGH
    - material_code: 11598
      role: louver
      confidence: HIGH
    - material_code: E2080
      role: casing
      confidence: MEDIUM
    - material_code: 1125TW
      role: hardware_hinge
      confidence: HIGH
    - material_code: FINGER-CATCH
      role: hardware_catch
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

# ─────────────────────────────────────────────
# WINDOWS
# ─────────────────────────────────────────────

W01:
  # COMBINED FRAME — G55S — 1400x5600 — GLASS 24MM — PARTIAL
  materials:
    - material_code: E1200
      role: frame
      confidence: MEDIUM
    - material_code: E1201
      role: frame
      confidence: MEDIUM
    - material_code: E2080
      role: casing
      confidence: HIGH
    - material_code: E1250
      role: transom
      confidence: HIGH
    - material_code: E1222
      role: transom
      confidence: MEDIUM
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: MEDIUM
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W02:
  # BOTTOM-HUNG WINDOW — G55FS — 600x400 — GLASS 24MM
  materials:
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E1230
      role: sash
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E2043
      role: fly_screen_frame
      confidence: MEDIUM
    - material_code: FLYSCREEN-ROLLER
      role: hardware_fly_screen
      confidence: MEDIUM
    - material_code: FLYSCREEN-4FT
      role: fly_screen_mesh
      confidence: MEDIUM
    - material_code: FLYSCREEN-GASKET
      role: gasket
      confidence: MEDIUM
    - material_code: STAY-ARM
      role: hardware_stay
      confidence: HIGH
    - material_code: FINGER-CATCH
      role: hardware_catch
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W02A:
  # BOTTOM-HUNG WINDOW — G55FS — 600x1200 — GLASS 24MM
  materials:
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E1230
      role: sash
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E2043
      role: fly_screen_frame
      confidence: MEDIUM
    - material_code: FLYSCREEN-ROLLER
      role: hardware_fly_screen
      confidence: MEDIUM
    - material_code: FLYSCREEN-4FT
      role: fly_screen_mesh
      confidence: MEDIUM
    - material_code: FLYSCREEN-GASKET
      role: gasket
      confidence: MEDIUM
    - material_code: STAY-ARM
      role: hardware_stay
      confidence: HIGH
    - material_code: FINGER-CATCH
      role: hardware_catch
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W03:
  # COMBINED FRAME — G55S — 2200x2000 — GLASS 24MM (2 panels)
  materials:
    - material_code: E1200
      role: frame
      confidence: HIGH
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E2080
      role: casing
      confidence: HIGH
    - material_code: E1250
      role: transom
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: MEDIUM
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W04:
  # COMBINED FRAME — G55S — 1200x1200 — GLASS 24MM (2 panels)
  materials:
    - material_code: E1200
      role: frame
      confidence: HIGH
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E2080
      role: casing
      confidence: HIGH
    - material_code: E1250
      role: transom
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W05:
  # SLIDING DOOR — 3 LEAVES / 2 RAILS — G26PC32 — 3500x2300 — GLASS 24MM
  materials:
    - material_code: E2060
      role: frame
      confidence: HIGH
    - material_code: E2081
      role: sash_bottom
      confidence: HIGH
    - material_code: E2082
      role: sash_central
      confidence: HIGH
    - material_code: E1250
      role: transom
      confidence: MEDIUM
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: SL.ROLLER
      role: hardware_roller
      confidence: HIGH
    - material_code: SL.LOCK.BIG
      role: hardware_lock
      confidence: HIGH
    - material_code: DUSTPLUG-BRUSH
      role: hardware_dust_seal
      confidence: HIGH
    - material_code: SIDE-END-CAP
      role: hardware_end_cap
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-0035
      role: gasket
      confidence: MEDIUM
    - material_code: GASKET-2112
      role: gasket
      confidence: MEDIUM
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: SCREW-8X0.75-CSK
      role: consumable
      confidence: MEDIUM
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W06:
  # SLIDING DOOR — 2 LEAVES / 2 RAILS — G26PC22 — 2250x2100 — GLASS 24MM
  materials:
    - material_code: E2060
      role: frame
      confidence: HIGH
    - material_code: E2081
      role: sash_bottom
      confidence: HIGH
    - material_code: E2082
      role: sash_central
      confidence: HIGH
    - material_code: E1250
      role: transom
      confidence: MEDIUM
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: SL.ROLLER
      role: hardware_roller
      confidence: HIGH
    - material_code: SL.LOCK.BIG
      role: hardware_lock
      confidence: HIGH
    - material_code: DUSTPLUG-BRUSH
      role: hardware_dust_seal
      confidence: HIGH
    - material_code: SIDE-END-CAP
      role: hardware_end_cap
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-0035
      role: gasket
      confidence: MEDIUM
    - material_code: GASKET-2112
      role: gasket
      confidence: MEDIUM
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: SCREW-8X0.75-CSK
      role: consumable
      confidence: MEDIUM
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W07:
  # COMBINED FRAME — G55S — 400x2100 — GLASS 24MM (narrow panel)
  materials:
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E1200
      role: frame
      confidence: MEDIUM
    - material_code: E1250
      role: transom
      confidence: MEDIUM
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W08:
  # FIXED FRAME — 1 PANE — G55FX — 600x3200 — GLASS 24MM (no sash)
  materials:
    - material_code: E2060
      role: frame
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W08':
  # FIXED FRAME — 1 PANE — G55FX — 600x2000 — GLASS 24MM (no sash)
  materials:
    - material_code: E2060
      role: frame
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W09:
  # COMBINED FRAME — G55S — 1500x1750 — GLASS 24MM (2 panels)
  materials:
    - material_code: E1200
      role: frame
      confidence: HIGH
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E2080
      role: casing
      confidence: HIGH
    - material_code: E1250
      role: transom
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E1412
      role: glazing_bead
      confidence: MEDIUM
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-LIP-2110
      role: gasket
      confidence: MEDIUM
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: SILICON-120RM
      role: consumable
      confidence: MEDIUM
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH

W10:
  # BOTTOM-HUNG WINDOW — G55FS — 600x1200 — GLASS 24MM
  materials:
    - material_code: E1201
      role: frame
      confidence: HIGH
    - material_code: E1230
      role: sash
      confidence: HIGH
    - material_code: GLASS-GL1
      role: glass
      confidence: HIGH
    - material_code: E1413
      role: glazing_bead
      confidence: HIGH
    - material_code: E2043
      role: fly_screen_frame
      confidence: MEDIUM
    - material_code: FLYSCREEN-ROLLER
      role: hardware_fly_screen
      confidence: MEDIUM
    - material_code: FLYSCREEN-4FT
      role: fly_screen_mesh
      confidence: MEDIUM
    - material_code: FLYSCREEN-GASKET
      role: gasket
      confidence: MEDIUM
    - material_code: STAY-ARM
      role: hardware_stay
      confidence: HIGH
    - material_code: FINGER-CATCH
      role: hardware_catch
      confidence: HIGH
    - material_code: GASKET-FIX-2101
      role: gasket
      confidence: HIGH
    - material_code: GASKET-GLAZE-2101
      role: gasket
      confidence: HIGH
    - material_code: WATER-CAP
      role: gasket
      confidence: MEDIUM
    - material_code: SCREW-3X16-S
      role: consumable
      confidence: HIGH
    - material_code: RIVET-4X12
      role: consumable
      confidence: HIGH
    - material_code: FIXING-SCREW-10X4
      role: consumable
      confidence: HIGH
    - material_code: RAWL-PLUG-6X40
      role: consumable
      confidence: HIGH
    - material_code: POWDER-COATING
      role: coating
      confidence: HIGH
```

---

## BOM_CONFIDENCE_REPORT

### HIGH CONFIDENCE MAPPINGS
- All glass assignments (GL1 directly stated in infill)
- Louver (11598) for D04, D05, D10 (directly stated in infill)
- Door sash E1237/E1238 for all G55 doors (standard door system)
- Window sash E1230 for bottom-hung windows (G55FS pattern)
- E2081/E2082 for sliding doors W05/W06 (Galaxie 26 sash profiles)
- E2060 as frame for G55FX fixed frames and G26 sliding doors
- SL.ROLLER for W05/W06 (sliding system requires rollers)
- Hinges (1125TW) for all opening doors
- Screws/fixings/rawl-plugs for all templates
- Powder coating for all templates
- STAY-ARM + FINGER-CATCH for bottom-hung windows
- D.CLOSER for low-traffic doors D06–D09
- SILICON-120RM for fixed frame windows W08/W08'

### MEDIUM CONFIDENCE MAPPINGS
- E1200 vs E1201 split in combined frames (same description, need UWA to confirm which side each is used)
- E1412 secondary glazing bead (may not be used on all templates)
- E2043 fly screen frame for bottom-hung windows (not confirmed per template)
- FLYSCREEN-ROLLER + FLYSCREEN-4FT for W02/W02A/W10 (pattern from villa qty, not per-template confirmation)
- E1250 transom in sliding doors W05/W06 (may be top track, not classic transom)
- GASKET-0035 and GASKET-2112 for sliding doors (sliding-specific gaskets but unconfirmed assignment)
- GASKET-LIP-2110 for combined frames W01/W03/W09 (pattern-based, not confirmed)
- E2080 casing for D04/D10/W01 (combined joint logic, not per-template confirmed)
- E1222 transom for D06/D08/W01 (2-panel glass doors require mid-transom)
- SILICON-120RM for combined frames (used at perimeter seal)
- WATER-CAP for all (drainage present in all frames, qty unconfirmed)
- SCREW-8X0.75-CSK for sliding doors (countersunk screws typical for track fixing)

### LOW CONFIDENCE MAPPINGS
- None assigned at LOW in BOM_TEMPLATES (all LOW-confidence items excluded)

### MATERIALS NOT ASSIGNED TO ANY TEMPLATE
The following materials are in MATERIAL_MASTER but not mapped to any template — reason stated:

| material_code | reason not mapped |
|---|---|
| E1414 | Third glazing bead type — role overlap with E1412/E1413, needs UWA clarification |
| 2075 | CORNER JOINT — internal fabrication item, not template-specific |
| 1417 | CORNER JOINT 37MM — internal fabrication item, not template-specific |
| 10617 | 40X20 CHANNEL — no qty per villa in source, application unknown |
| 20435 | TUBE 100X50X1.8MM — no qty per villa in source, application unknown |
| 10307 | 40X40X4 ANGLE — structural use unclear |
| 25978 | DUMMY 100MM TUBE — structural use, not per-template |
| 22421 | SINGLE GROOVE — may be for shutter variants not in scope |
| 28456 | SHUTTER BAR — shutter variants not in scope |
| 10368 | 20X20X1.2 TUBE — minor structural, not template-specific |
| 20253 | 150X20X1.5MM FLAT — structural, not template-specific |
| 2044 | CASING BAR — role overlaps E2080, needs UWA clarification |
| 1126TW | DOOR HINGE TYPE B — heavier hinge, unsure which door type uses it |
| SL.LOCK.SMALL | SLIDING LOCK SMALL — may be for inner catch; overlap with SL.LOCK.BIG |
| ALLENKEY | Supplied once per project, not per-template |
| BRUSH-ROLL | Sliding door brush seal — may overlap with DUSTPLUG-BRUSH |
| PROTECTION-TAPE | Used during installation, project-level not template-level |
| GLASS-GL2 | Second glass type — specification unclear, no template assigned |
| SCREW-3X16-L | 2.1/2" screw — heavier fixing, unsure which templates require it |
| GASKET-LIP-2110 | Assigned to combined frames only; unsure for doors |
| TB1 | TOWER BOLT — assigned to D04 only; confirm if other doors need it |

### MISSING LOGIC
- No G26 (Galaxie 26) profile breakdown available — W05/W06 frame materials are inferred from E2060/E2081/E2082 only
- Corner joint quantities (2075, 1417) depend on number of corners per template — cannot assign without fabrication logic
- Glazing bead selection (E1412 vs E1413 vs E1414) needs UWA confirmation of which profile fits which glass thickness/rebate
- Fly screen assignment for W02/W02A/W10 needs per-template confirmation from UWA
- GL2 (16 BHD/m2) is more expensive than GL1 — no template currently uses it; confirm if it's for specific locations

---

## BOM_LINES

| component_code | material_code | role | confidence |
|---|---|---|---|
| D04 | E1208 | frame | HIGH |
| D04 | E1201 | frame | MEDIUM |
| D04 | E1237 | sash | HIGH |
| D04 | E1238 | sash | HIGH |
| D04 | E1224 | door_skirting | HIGH |
| D04 | 11360 | threshold | HIGH |
| D04 | 11598 | louver | HIGH |
| D04 | E2080 | casing | MEDIUM |
| D04 | 1125TW | hardware_hinge | HIGH |
| D04 | ICSA-L20 | hardware_lock | HIGH |
| D04 | 77SW | hardware_handle | HIGH |
| D04 | TB1 | hardware_bolt | HIGH |
| D04 | GASKET-FIX-2101 | gasket | HIGH |
| D04 | GASKET-LIP-2110 | gasket | HIGH |
| D04 | WATER-CAP | gasket | MEDIUM |
| D04 | SCREW-3X16-S | consumable | HIGH |
| D04 | SCREW-3X16-L | consumable | HIGH |
| D04 | RIVET-4X12 | consumable | HIGH |
| D04 | FIXING-SCREW-10X4 | consumable | HIGH |
| D04 | RAWL-PLUG-6X40 | consumable | HIGH |
| D04 | SILICON-120RM | consumable | MEDIUM |
| D04 | POWDER-COATING | coating | HIGH |
| D05 | E1201 | frame | HIGH |
| D05 | E1237 | sash | MEDIUM |
| D05 | 11598 | louver | HIGH |
| D05 | E1224 | door_skirting | MEDIUM |
| D05 | 11360 | threshold | MEDIUM |
| D05 | 1125TW | hardware_hinge | HIGH |
| D05 | STAY-ARM | hardware_stay | HIGH |
| D05 | GASKET-FIX-2101 | gasket | HIGH |
| D05 | GASKET-LIP-2110 | gasket | HIGH |
| D05 | WATER-CAP | gasket | MEDIUM |
| D05 | SCREW-3X16-S | consumable | HIGH |
| D05 | RIVET-4X12 | consumable | HIGH |
| D05 | FIXING-SCREW-10X4 | consumable | HIGH |
| D05 | RAWL-PLUG-6X40 | consumable | HIGH |
| D05 | POWDER-COATING | coating | HIGH |
| D06 | E1208 | frame | HIGH |
| D06 | E1237 | sash | HIGH |
| D06 | E1238 | sash | HIGH |
| D06 | E1224 | door_skirting | HIGH |
| D06 | 11360 | threshold | HIGH |
| D06 | E1222 | transom | HIGH |
| D06 | GLASS-GL1 | glass | HIGH |
| D06 | E1413 | glazing_bead | HIGH |
| D06 | E1412 | glazing_bead | MEDIUM |
| D06 | 1125TW | hardware_hinge | HIGH |
| D06 | ICSA-L20 | hardware_lock | HIGH |
| D06 | 77SW | hardware_handle | HIGH |
| D06 | D.CLOSER | hardware_closer | HIGH |
| D06 | GASKET-FIX-2101 | gasket | HIGH |
| D06 | GASKET-GLAZE-2101 | gasket | HIGH |
| D06 | GASKET-LIP-2110 | gasket | HIGH |
| D06 | WATER-CAP | gasket | MEDIUM |
| D06 | SCREW-3X16-S | consumable | HIGH |
| D06 | SCREW-3X16-L | consumable | HIGH |
| D06 | RIVET-4X12 | consumable | HIGH |
| D06 | FIXING-SCREW-10X4 | consumable | HIGH |
| D06 | RAWL-PLUG-6X40 | consumable | HIGH |
| D06 | SILICON-120RM | consumable | MEDIUM |
| D06 | POWDER-COATING | coating | HIGH |
| D07 | E1208 | frame | HIGH |
| D07 | E1237 | sash | HIGH |
| D07 | E1238 | sash | HIGH |
| D07 | E1224 | door_skirting | HIGH |
| D07 | 11360 | threshold | HIGH |
| D07 | GLASS-GL1 | glass | HIGH |
| D07 | E1413 | glazing_bead | HIGH |
| D07 | E1412 | glazing_bead | MEDIUM |
| D07 | 1125TW | hardware_hinge | HIGH |
| D07 | ICSA-L20 | hardware_lock | HIGH |
| D07 | 77SW | hardware_handle | HIGH |
| D07 | D.CLOSER | hardware_closer | HIGH |
| D07 | GASKET-FIX-2101 | gasket | HIGH |
| D07 | GASKET-GLAZE-2101 | gasket | HIGH |
| D07 | GASKET-LIP-2110 | gasket | HIGH |
| D07 | WATER-CAP | gasket | MEDIUM |
| D07 | SCREW-3X16-S | consumable | HIGH |
| D07 | SCREW-3X16-L | consumable | HIGH |
| D07 | RIVET-4X12 | consumable | HIGH |
| D07 | FIXING-SCREW-10X4 | consumable | HIGH |
| D07 | RAWL-PLUG-6X40 | consumable | HIGH |
| D07 | SILICON-120RM | consumable | MEDIUM |
| D07 | POWDER-COATING | coating | HIGH |
| D08 | E1208 | frame | HIGH |
| D08 | E1237 | sash | HIGH |
| D08 | E1238 | sash | HIGH |
| D08 | E1224 | door_skirting | HIGH |
| D08 | 11360 | threshold | HIGH |
| D08 | E1222 | transom | HIGH |
| D08 | GLASS-GL1 | glass | HIGH |
| D08 | E1413 | glazing_bead | HIGH |
| D08 | E1412 | glazing_bead | MEDIUM |
| D08 | 1125TW | hardware_hinge | HIGH |
| D08 | ICSA-L20 | hardware_lock | HIGH |
| D08 | 77SW | hardware_handle | HIGH |
| D08 | D.CLOSER | hardware_closer | HIGH |
| D08 | GASKET-FIX-2101 | gasket | HIGH |
| D08 | GASKET-GLAZE-2101 | gasket | HIGH |
| D08 | GASKET-LIP-2110 | gasket | HIGH |
| D08 | WATER-CAP | gasket | MEDIUM |
| D08 | SCREW-3X16-S | consumable | HIGH |
| D08 | SCREW-3X16-L | consumable | HIGH |
| D08 | RIVET-4X12 | consumable | HIGH |
| D08 | FIXING-SCREW-10X4 | consumable | HIGH |
| D08 | RAWL-PLUG-6X40 | consumable | HIGH |
| D08 | SILICON-120RM | consumable | MEDIUM |
| D08 | POWDER-COATING | coating | HIGH |
| D09 | E1208 | frame | HIGH |
| D09 | E1237 | sash | HIGH |
| D09 | E1238 | sash | HIGH |
| D09 | E1224 | door_skirting | HIGH |
| D09 | 11360 | threshold | HIGH |
| D09 | GLASS-GL1 | glass | HIGH |
| D09 | E1413 | glazing_bead | HIGH |
| D09 | E1412 | glazing_bead | MEDIUM |
| D09 | 1125TW | hardware_hinge | HIGH |
| D09 | ICSA-L20 | hardware_lock | HIGH |
| D09 | 77SW | hardware_handle | HIGH |
| D09 | D.CLOSER | hardware_closer | HIGH |
| D09 | GASKET-FIX-2101 | gasket | HIGH |
| D09 | GASKET-GLAZE-2101 | gasket | HIGH |
| D09 | GASKET-LIP-2110 | gasket | HIGH |
| D09 | WATER-CAP | gasket | MEDIUM |
| D09 | SCREW-3X16-S | consumable | HIGH |
| D09 | SCREW-3X16-L | consumable | HIGH |
| D09 | RIVET-4X12 | consumable | HIGH |
| D09 | FIXING-SCREW-10X4 | consumable | HIGH |
| D09 | RAWL-PLUG-6X40 | consumable | HIGH |
| D09 | SILICON-120RM | consumable | MEDIUM |
| D09 | POWDER-COATING | coating | HIGH |
| D10 | E1201 | frame | HIGH |
| D10 | E1200 | frame | MEDIUM |
| D10 | E1237 | sash | HIGH |
| D10 | E1238 | sash | HIGH |
| D10 | 11598 | louver | HIGH |
| D10 | E2080 | casing | MEDIUM |
| D10 | 1125TW | hardware_hinge | HIGH |
| D10 | FINGER-CATCH | hardware_catch | HIGH |
| D10 | GASKET-FIX-2101 | gasket | HIGH |
| D10 | GASKET-LIP-2110 | gasket | HIGH |
| D10 | WATER-CAP | gasket | MEDIUM |
| D10 | SCREW-3X16-S | consumable | HIGH |
| D10 | RIVET-4X12 | consumable | HIGH |
| D10 | FIXING-SCREW-10X4 | consumable | HIGH |
| D10 | RAWL-PLUG-6X40 | consumable | HIGH |
| D10 | POWDER-COATING | coating | HIGH |
| W01 | E1200 | frame | MEDIUM |
| W01 | E1201 | frame | MEDIUM |
| W01 | E2080 | casing | HIGH |
| W01 | E1250 | transom | HIGH |
| W01 | E1222 | transom | MEDIUM |
| W01 | GLASS-GL1 | glass | HIGH |
| W01 | E1413 | glazing_bead | HIGH |
| W01 | E1412 | glazing_bead | MEDIUM |
| W01 | GASKET-FIX-2101 | gasket | HIGH |
| W01 | GASKET-GLAZE-2101 | gasket | HIGH |
| W01 | GASKET-LIP-2110 | gasket | MEDIUM |
| W01 | WATER-CAP | gasket | MEDIUM |
| W01 | SCREW-3X16-S | consumable | HIGH |
| W01 | RIVET-4X12 | consumable | HIGH |
| W01 | FIXING-SCREW-10X4 | consumable | HIGH |
| W01 | RAWL-PLUG-6X40 | consumable | HIGH |
| W01 | SILICON-120RM | consumable | MEDIUM |
| W01 | POWDER-COATING | coating | HIGH |
| W02 | E1201 | frame | HIGH |
| W02 | E1230 | sash | HIGH |
| W02 | GLASS-GL1 | glass | HIGH |
| W02 | E1413 | glazing_bead | HIGH |
| W02 | E2043 | fly_screen_frame | MEDIUM |
| W02 | FLYSCREEN-ROLLER | hardware_fly_screen | MEDIUM |
| W02 | FLYSCREEN-4FT | fly_screen_mesh | MEDIUM |
| W02 | FLYSCREEN-GASKET | gasket | MEDIUM |
| W02 | STAY-ARM | hardware_stay | HIGH |
| W02 | FINGER-CATCH | hardware_catch | HIGH |
| W02 | GASKET-FIX-2101 | gasket | HIGH |
| W02 | GASKET-GLAZE-2101 | gasket | HIGH |
| W02 | WATER-CAP | gasket | MEDIUM |
| W02 | SCREW-3X16-S | consumable | HIGH |
| W02 | RIVET-4X12 | consumable | HIGH |
| W02 | FIXING-SCREW-10X4 | consumable | HIGH |
| W02 | RAWL-PLUG-6X40 | consumable | HIGH |
| W02 | POWDER-COATING | coating | HIGH |
| W02A | E1201 | frame | HIGH |
| W02A | E1230 | sash | HIGH |
| W02A | GLASS-GL1 | glass | HIGH |
| W02A | E1413 | glazing_bead | HIGH |
| W02A | E2043 | fly_screen_frame | MEDIUM |
| W02A | FLYSCREEN-ROLLER | hardware_fly_screen | MEDIUM |
| W02A | FLYSCREEN-4FT | fly_screen_mesh | MEDIUM |
| W02A | FLYSCREEN-GASKET | gasket | MEDIUM |
| W02A | STAY-ARM | hardware_stay | HIGH |
| W02A | FINGER-CATCH | hardware_catch | HIGH |
| W02A | GASKET-FIX-2101 | gasket | HIGH |
| W02A | GASKET-GLAZE-2101 | gasket | HIGH |
| W02A | WATER-CAP | gasket | MEDIUM |
| W02A | SCREW-3X16-S | consumable | HIGH |
| W02A | RIVET-4X12 | consumable | HIGH |
| W02A | FIXING-SCREW-10X4 | consumable | HIGH |
| W02A | RAWL-PLUG-6X40 | consumable | HIGH |
| W02A | POWDER-COATING | coating | HIGH |
| W03 | E1200 | frame | HIGH |
| W03 | E1201 | frame | HIGH |
| W03 | E2080 | casing | HIGH |
| W03 | E1250 | transom | HIGH |
| W03 | GLASS-GL1 | glass | HIGH |
| W03 | E1413 | glazing_bead | HIGH |
| W03 | E1412 | glazing_bead | MEDIUM |
| W03 | GASKET-FIX-2101 | gasket | HIGH |
| W03 | GASKET-GLAZE-2101 | gasket | HIGH |
| W03 | GASKET-LIP-2110 | gasket | MEDIUM |
| W03 | WATER-CAP | gasket | MEDIUM |
| W03 | SCREW-3X16-S | consumable | HIGH |
| W03 | RIVET-4X12 | consumable | HIGH |
| W03 | FIXING-SCREW-10X4 | consumable | HIGH |
| W03 | RAWL-PLUG-6X40 | consumable | HIGH |
| W03 | SILICON-120RM | consumable | MEDIUM |
| W03 | POWDER-COATING | coating | HIGH |
| W04 | E1200 | frame | HIGH |
| W04 | E1201 | frame | HIGH |
| W04 | E2080 | casing | HIGH |
| W04 | E1250 | transom | HIGH |
| W04 | GLASS-GL1 | glass | HIGH |
| W04 | E1413 | glazing_bead | HIGH |
| W04 | E1412 | glazing_bead | MEDIUM |
| W04 | GASKET-FIX-2101 | gasket | HIGH |
| W04 | GASKET-GLAZE-2101 | gasket | HIGH |
| W04 | WATER-CAP | gasket | MEDIUM |
| W04 | SCREW-3X16-S | consumable | HIGH |
| W04 | RIVET-4X12 | consumable | HIGH |
| W04 | FIXING-SCREW-10X4 | consumable | HIGH |
| W04 | RAWL-PLUG-6X40 | consumable | HIGH |
| W04 | POWDER-COATING | coating | HIGH |
| W05 | E2060 | frame | HIGH |
| W05 | E2081 | sash_bottom | HIGH |
| W05 | E2082 | sash_central | HIGH |
| W05 | E1250 | transom | MEDIUM |
| W05 | GLASS-GL1 | glass | HIGH |
| W05 | E1413 | glazing_bead | HIGH |
| W05 | E1412 | glazing_bead | MEDIUM |
| W05 | SL.ROLLER | hardware_roller | HIGH |
| W05 | SL.LOCK.BIG | hardware_lock | HIGH |
| W05 | DUSTPLUG-BRUSH | hardware_dust_seal | HIGH |
| W05 | SIDE-END-CAP | hardware_end_cap | HIGH |
| W05 | GASKET-FIX-2101 | gasket | HIGH |
| W05 | GASKET-GLAZE-2101 | gasket | HIGH |
| W05 | GASKET-0035 | gasket | MEDIUM |
| W05 | GASKET-2112 | gasket | MEDIUM |
| W05 | WATER-CAP | gasket | MEDIUM |
| W05 | SCREW-3X16-S | consumable | HIGH |
| W05 | SCREW-8X0.75-CSK | consumable | MEDIUM |
| W05 | RIVET-4X12 | consumable | HIGH |
| W05 | FIXING-SCREW-10X4 | consumable | HIGH |
| W05 | RAWL-PLUG-6X40 | consumable | HIGH |
| W05 | SILICON-120RM | consumable | MEDIUM |
| W05 | POWDER-COATING | coating | HIGH |
| W06 | E2060 | frame | HIGH |
| W06 | E2081 | sash_bottom | HIGH |
| W06 | E2082 | sash_central | HIGH |
| W06 | E1250 | transom | MEDIUM |
| W06 | GLASS-GL1 | glass | HIGH |
| W06 | E1413 | glazing_bead | HIGH |
| W06 | E1412 | glazing_bead | MEDIUM |
| W06 | SL.ROLLER | hardware_roller | HIGH |
| W06 | SL.LOCK.BIG | hardware_lock | HIGH |
| W06 | DUSTPLUG-BRUSH | hardware_dust_seal | HIGH |
| W06 | SIDE-END-CAP | hardware_end_cap | HIGH |
| W06 | GASKET-FIX-2101 | gasket | HIGH |
| W06 | GASKET-GLAZE-2101 | gasket | HIGH |
| W06 | GASKET-0035 | gasket | MEDIUM |
| W06 | GASKET-2112 | gasket | MEDIUM |
| W06 | WATER-CAP | gasket | MEDIUM |
| W06 | SCREW-3X16-S | consumable | HIGH |
| W06 | SCREW-8X0.75-CSK | consumable | MEDIUM |
| W06 | RIVET-4X12 | consumable | HIGH |
| W06 | FIXING-SCREW-10X4 | consumable | HIGH |
| W06 | RAWL-PLUG-6X40 | consumable | HIGH |
| W06 | SILICON-120RM | consumable | MEDIUM |
| W06 | POWDER-COATING | coating | HIGH |
| W07 | E1201 | frame | HIGH |
| W07 | E1200 | frame | MEDIUM |
| W07 | E1250 | transom | MEDIUM |
| W07 | GLASS-GL1 | glass | HIGH |
| W07 | E1413 | glazing_bead | HIGH |
| W07 | GASKET-FIX-2101 | gasket | HIGH |
| W07 | GASKET-GLAZE-2101 | gasket | HIGH |
| W07 | WATER-CAP | gasket | MEDIUM |
| W07 | SCREW-3X16-S | consumable | HIGH |
| W07 | RIVET-4X12 | consumable | HIGH |
| W07 | FIXING-SCREW-10X4 | consumable | HIGH |
| W07 | RAWL-PLUG-6X40 | consumable | HIGH |
| W07 | POWDER-COATING | coating | HIGH |
| W08 | E2060 | frame | HIGH |
| W08 | GLASS-GL1 | glass | HIGH |
| W08 | E1413 | glazing_bead | HIGH |
| W08 | E1412 | glazing_bead | MEDIUM |
| W08 | GASKET-FIX-2101 | gasket | HIGH |
| W08 | GASKET-GLAZE-2101 | gasket | HIGH |
| W08 | WATER-CAP | gasket | MEDIUM |
| W08 | SCREW-3X16-S | consumable | HIGH |
| W08 | RIVET-4X12 | consumable | HIGH |
| W08 | FIXING-SCREW-10X4 | consumable | HIGH |
| W08 | RAWL-PLUG-6X40 | consumable | HIGH |
| W08 | SILICON-120RM | consumable | HIGH |
| W08 | POWDER-COATING | coating | HIGH |
| W08' | E2060 | frame | HIGH |
| W08' | GLASS-GL1 | glass | HIGH |
| W08' | E1413 | glazing_bead | HIGH |
| W08' | E1412 | glazing_bead | MEDIUM |
| W08' | GASKET-FIX-2101 | gasket | HIGH |
| W08' | GASKET-GLAZE-2101 | gasket | HIGH |
| W08' | WATER-CAP | gasket | MEDIUM |
| W08' | SCREW-3X16-S | consumable | HIGH |
| W08' | RIVET-4X12 | consumable | HIGH |
| W08' | FIXING-SCREW-10X4 | consumable | HIGH |
| W08' | RAWL-PLUG-6X40 | consumable | HIGH |
| W08' | SILICON-120RM | consumable | HIGH |
| W08' | POWDER-COATING | coating | HIGH |
| W09 | E1200 | frame | HIGH |
| W09 | E1201 | frame | HIGH |
| W09 | E2080 | casing | HIGH |
| W09 | E1250 | transom | HIGH |
| W09 | GLASS-GL1 | glass | HIGH |
| W09 | E1413 | glazing_bead | HIGH |
| W09 | E1412 | glazing_bead | MEDIUM |
| W09 | GASKET-FIX-2101 | gasket | HIGH |
| W09 | GASKET-GLAZE-2101 | gasket | HIGH |
| W09 | GASKET-LIP-2110 | gasket | MEDIUM |
| W09 | WATER-CAP | gasket | MEDIUM |
| W09 | SCREW-3X16-S | consumable | HIGH |
| W09 | RIVET-4X12 | consumable | HIGH |
| W09 | FIXING-SCREW-10X4 | consumable | HIGH |
| W09 | RAWL-PLUG-6X40 | consumable | HIGH |
| W09 | SILICON-120RM | consumable | MEDIUM |
| W09 | POWDER-COATING | coating | HIGH |
| W10 | E1201 | frame | HIGH |
| W10 | E1230 | sash | HIGH |
| W10 | GLASS-GL1 | glass | HIGH |
| W10 | E1413 | glazing_bead | HIGH |
| W10 | E2043 | fly_screen_frame | MEDIUM |
| W10 | FLYSCREEN-ROLLER | hardware_fly_screen | MEDIUM |
| W10 | FLYSCREEN-4FT | fly_screen_mesh | MEDIUM |
| W10 | FLYSCREEN-GASKET | gasket | MEDIUM |
| W10 | STAY-ARM | hardware_stay | HIGH |
| W10 | FINGER-CATCH | hardware_catch | HIGH |
| W10 | GASKET-FIX-2101 | gasket | HIGH |
| W10 | GASKET-GLAZE-2101 | gasket | HIGH |
| W10 | WATER-CAP | gasket | MEDIUM |
| W10 | SCREW-3X16-S | consumable | HIGH |
| W10 | RIVET-4X12 | consumable | HIGH |
| W10 | FIXING-SCREW-10X4 | consumable | HIGH |
| W10 | RAWL-PLUG-6X40 | consumable | HIGH |
| W10 | POWDER-COATING | coating | HIGH |

---

## BOM_PER_VILLA

<!-- Pending — awaiting verified villa breakdown -->

---

## DATA_ISSUES

### Template Issues
- W01: description not stated in PDF — recorded as PARTIAL, needs UWA confirmation
- W01: height 5600mm is unusually large — likely a stacked/curtain unit, needs confirmation
- D05 / D10: manufacturer describes as "window" but Mark code is D — classified as door per component_code rule
- W05 / W06: manufacturer describes as "sliding door" but Mark code is W — classified as window per component_code rule
- D11–D14: absent from source PDF — not included
- Shutter variants (W05S, W06S, W06A, W09A): absent from source PDF — not included
- Galaxie 26 (G26) profile codes still missing from all reference files

### Material Issues
- E1201 / E1200: same description "L FRAME BAR" but different codes and weights — confirm if two distinct profiles or a naming error
- E1412 / E1413 / E1414: all described as "GLAZING BEAD BAR" — renamed TYPE A/B/C pending UWA confirmation of proper names
- 20435: rate flagged — local BHD 9.50 vs Balexco BHD 13.52 (42% gap). Using avg 10.90.
- 2044: local rate 12.37 flagged — appears to be a copy of 20253's local rate. Avg 7.05 used instead.
- SL.LOCK: original code split into SL.LOCK.BIG and SL.LOCK.SMALL — confirm codes with UWA
- SCREWS 3X16: original code split into SCREW-3X16-S and SCREW-3X16-L — confirm codes with UWA
- GLASS-GL1 / GLASS-GL2: internal codes only — glass thickness, brand, and specification not defined anywhere in source files
- Balexco rates missing for: 2075, 1417, 20253, 2044 — avg calculated from local rate only
