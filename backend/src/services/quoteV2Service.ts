import { db } from '../config/db';
import {
  QuotationItem,
  QuoteResult,
  QuoteComponentBreakdown,
  QuoteMaterialLine,
  QuoteMaterialSummary,
} from '@erp/shared';

interface BomRow {
  component_code: string;
  material_code: string;
  role: string;
  confidence: string;
  rate_fils: number;
  rate_source_flag: string | null;
  material_name: string | null;
  material_unit: string | null;
}

/**
 * For each template item:
 *   BOM lookup key = template.parent_code ?? template.code
 *   required_units = item.quantity (1 unit of each material per component unit)
 *   cost = required_units × rate_fils
 *
 * For each custom item:
 *   cost = quantity × custom_rate_fils
 */
export const quoteV2Service = {
  async calculateQuote(
    projectId: string,
    projectName: string,
    clientName: string,
    items: QuotationItem[],
  ): Promise<QuoteResult> {
    const templateItems = items.filter((i) => i.item_type === 'template');
    const customItems = items.filter((i) => i.item_type === 'custom');
    const savedItems = items.filter((i) => i.item_type === 'saved_item');

    // Collect all BOM lookup codes (use parent_code when available)
    const bomCodes = [
      ...new Set(
        templateItems
          .map((i) => i.template?.parent_code ?? i.template?.code)
          .filter((c): c is string => !!c),
      ),
    ];

    // Single batch query for all BOM material lines
    const bomMap = new Map<string, BomRow[]>();
    if (bomCodes.length > 0) {
      const result = await db.query<BomRow>(
        `SELECT
           cbl.component_code,
           cbl.material_code,
           cbl.role,
           cbl.confidence,
           COALESCE(m.rate_fils, 0)  AS rate_fils,
           m.rate_source_flag,
           m.name                    AS material_name,
           m.unit::text              AS material_unit
         FROM component_bom_lines cbl
         LEFT JOIN materials m ON m.code = cbl.material_code
         WHERE cbl.component_code = ANY($1)
         ORDER BY cbl.component_code, cbl.role, cbl.material_code`,
        [bomCodes],
      );
      for (const row of result.rows) {
        const list = bomMap.get(row.component_code) ?? [];
        list.push(row);
        bomMap.set(row.component_code, list);
      }
    }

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

    const flaggedCodes = new Set<string>();
    let grandTotal = 0;

    const breakdownByComponent: QuoteComponentBreakdown[] = [];

    // Template items
    for (const item of templateItems) {
      const bomKey = item.template?.parent_code ?? item.template?.code ?? '';
      const bomLines = bomMap.get(bomKey) ?? [];
      let componentCost = 0;

      const materials: QuoteMaterialLine[] = bomLines.map((bom) => {
        const required_units = item.quantity;
        const line_cost_fils = required_units * bom.rate_fils;
        componentCost += line_cost_fils;
        if (bom.rate_source_flag) flaggedCodes.add(bom.material_code);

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

      grandTotal += componentCost;
      breakdownByComponent.push({
        component_code: item.template?.code ?? 'CUSTOM',
        quantity: item.quantity,
        component_cost_fils: componentCost,
        materials,
      });
    }

    // Saved library items — cost = stored total_cost_fils × quantity
    for (const item of savedItems) {
      const rate = item.saved_item?.total_cost_fils ?? 0;
      const cost = item.quantity * rate;
      grandTotal += cost;

      breakdownByComponent.push({
        component_code: `ITEM:${item.saved_item?.name ?? item.saved_item_id ?? 'item'}`,
        quantity: item.quantity,
        component_cost_fils: cost,
        materials: (item.saved_item?.materials ?? []).map((m) => ({
          material_code: m.material_code,
          material_name: m.material_name,
          material_unit: null,
          role: 'item_material',
          confidence: 'HIGH',
          rate_fils: m.unit_rate_fils,
          rate_source_flag: null,
          required_units: m.quantity * item.quantity,
          line_cost_fils: m.total_cost_fils * item.quantity,
        })),
      });
    }

    // Custom items
    for (const item of customItems) {
      const rate = item.custom_rate_fils ?? 0;
      const cost = item.quantity * rate;
      grandTotal += cost;

      breakdownByComponent.push({
        component_code: `CUSTOM:${item.custom_name ?? 'item'}`,
        quantity: item.quantity,
        component_cost_fils: cost,
        materials: [
          {
            material_code: 'CUSTOM',
            material_name: item.custom_name,
            material_unit: 'pcs',
            role: 'custom',
            confidence: 'HIGH',
            rate_fils: rate,
            rate_source_flag: null,
            required_units: item.quantity,
            line_cost_fils: cost,
          },
        ],
      });
    }

    const breakdownByMaterial: QuoteMaterialSummary[] = Array.from(materialTotals.entries())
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
      project_id: projectId,
      client_name: clientName,
      project_name: projectName,
      total_cost_fils: grandTotal,
      total_cost_bhd: grandTotal / 1000,
      breakdown_by_component: breakdownByComponent,
      breakdown_by_material: breakdownByMaterial,
      has_flagged_rates: flaggedCodes.size > 0,
      flagged_codes: Array.from(flaggedCodes),
    };
  },
};
