import { db } from '../config/db';
import {
  Project,
  QuoteResult,
  QuoteComponentBreakdown,
  QuoteMaterialLine,
  QuoteMaterialSummary,
} from '@erp/shared';

interface BomMaterialRow {
  component_code: string;
  material_code: string;
  role: string;
  confidence: string;
  rate_fils: number;
  rate_source_flag: string | null;
  material_name: string | null;
  material_unit: string | null;
}

export const quoteService = {
  /**
   * Calculate a full project quotation.
   *
   * For each component:
   *   - Fetch all BOM material lines joined with materials (rates).
   *   - required_units = component.quantity (1 unit of each material per component unit).
   *   - line_cost_fils = required_units × rate_fils.
   *
   * Aggregates:
   *   - breakdown_by_component: cost per component type.
   *   - breakdown_by_material: deduplicated totals across all components.
   */
  async calculateQuote(project: Project): Promise<QuoteResult> {
    const componentCodes = project.components.map((c) => c.component_code);

    // Single query: BOM lines for all components, enriched with material rates.
    const bomResult = await db.query<BomMaterialRow>(
      `SELECT
         cbl.component_code,
         cbl.material_code,
         cbl.role,
         cbl.confidence,
         COALESCE(m.rate_fils, 0)        AS rate_fils,
         m.rate_source_flag,
         m.name                          AS material_name,
         m.unit::text                    AS material_unit
       FROM component_bom_lines cbl
       LEFT JOIN materials m ON m.code = cbl.material_code
       WHERE cbl.component_code = ANY($1)
       ORDER BY cbl.component_code, cbl.role, cbl.material_code`,
      [componentCodes],
    );

    // Index BOM rows by component_code for fast lookup.
    const bomByComponent = new Map<string, BomMaterialRow[]>();
    for (const row of bomResult.rows) {
      const list = bomByComponent.get(row.component_code) ?? [];
      list.push(row);
      bomByComponent.set(row.component_code, list);
    }

    // Unknown component codes (no BOM lines found).
    const missingComponents = project.components
      .filter((c) => !bomByComponent.has(c.component_code))
      .map((c) => c.component_code);

    if (missingComponents.length > 0) {
      throw new Error(
        `No BOM data for component(s): ${missingComponents.join(', ')}`,
      );
    }

    // Aggregated material totals across the whole project.
    const materialTotals = new Map<
      string,
      {
        material_name: string | null;
        material_unit: string | null;
        rate_fils: number;
        rate_source_flag: string | null;
        total_required_units: number;
        total_cost_fils: number;
      }
    >();

    let grandTotalFils = 0;
    const flaggedCodes = new Set<string>();

    // Build per-component breakdowns.
    const breakdownByComponent: QuoteComponentBreakdown[] = project.components.map(
      (comp) => {
        const bomLines = bomByComponent.get(comp.component_code) ?? [];
        let componentCost = 0;

        const materials: QuoteMaterialLine[] = bomLines.map((bom) => {
          const required_units = comp.quantity;
          const line_cost_fils = required_units * bom.rate_fils;
          componentCost += line_cost_fils;

          // Track flag.
          if (bom.rate_source_flag) flaggedCodes.add(bom.material_code);

          // Accumulate into material totals.
          const existing = materialTotals.get(bom.material_code);
          if (existing) {
            existing.total_required_units += required_units;
            existing.total_cost_fils += line_cost_fils;
          } else {
            materialTotals.set(bom.material_code, {
              material_name: bom.material_name,
              material_unit: bom.material_unit,
              rate_fils: bom.rate_fils,
              rate_source_flag: bom.rate_source_flag,
              total_required_units: required_units,
              total_cost_fils: line_cost_fils,
            });
          }

          return {
            material_code: bom.material_code,
            material_name: bom.material_name,
            material_unit: bom.material_unit,
            role: bom.role,
            confidence: bom.confidence,
            rate_fils: bom.rate_fils,
            rate_source_flag: bom.rate_source_flag,
            required_units,
            line_cost_fils,
          };
        });

        grandTotalFils += componentCost;

        return {
          component_code: comp.component_code,
          quantity: comp.quantity,
          component_cost_fils: componentCost,
          materials,
        };
      },
    );

    // Build material summary, sorted by cost descending.
    const breakdownByMaterial: QuoteMaterialSummary[] = Array.from(
      materialTotals.entries(),
    )
      .map(([material_code, data]) => ({
        material_code,
        material_name: data.material_name,
        material_unit: data.material_unit,
        total_required_units: data.total_required_units,
        rate_fils: data.rate_fils,
        rate_source_flag: data.rate_source_flag,
        total_cost_fils: data.total_cost_fils,
      }))
      .sort((a, b) => b.total_cost_fils - a.total_cost_fils);

    return {
      project_id: project.id,
      client_name: project.client_name,
      project_name: project.project_name,
      total_cost_fils: grandTotalFils,
      total_cost_bhd: grandTotalFils / 1000,
      breakdown_by_component: breakdownByComponent,
      breakdown_by_material: breakdownByMaterial,
      has_flagged_rates: flaggedCodes.size > 0,
      flagged_codes: Array.from(flaggedCodes),
    };
  },
};
