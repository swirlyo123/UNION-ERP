'use client';

import { QuoteResult } from '@erp/shared';

interface Props {
  quote: QuoteResult;
}

function bhd(fils: number) {
  return `BHD ${(fils / 1000).toFixed(3)}`;
}

export function QuotePanel({ quote }: Props) {
  return (
    <div className="space-y-6">
      {/* Total cost banner */}
      <div className="bg-indigo-600 rounded-2xl p-6 text-white">
        <p className="text-sm font-medium text-indigo-200">Total Estimated Cost</p>
        <p className="text-4xl font-bold mt-1">{bhd(quote.total_cost_fils)}</p>
        <p className="text-xs text-indigo-300 mt-2">
          {quote.client_name} · {quote.project_name}
        </p>
        {quote.has_flagged_rates && (
          <p className="mt-3 text-xs bg-yellow-400/20 text-yellow-200 rounded-lg px-3 py-2">
            ⚠ {quote.flagged_codes.length} material{quote.flagged_codes.length > 1 ? 's' : ''} with unconfirmed rates:{' '}
            {quote.flagged_codes.join(', ')}
          </p>
        )}
      </div>

      {/* By component */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Breakdown by Component</h3>
        <div className="space-y-2">
          {quote.breakdown_by_component.map((c) => (
            <div
              key={c.component_code}
              className="flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-gray-100 shadow-sm"
            >
              <div>
                <p className="text-sm font-semibold text-gray-800">{c.component_code.replace('CUSTOM:', '')}</p>
                <p className="text-xs text-gray-400">
                  {c.quantity} unit{c.quantity !== 1 ? 's' : ''} · {c.materials.length} material{c.materials.length !== 1 ? 's' : ''}
                </p>
              </div>
              <p className="text-sm font-bold text-gray-800">{bhd(c.component_cost_fils)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Top materials */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Material Summary</h3>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-2.5 font-semibold text-gray-600">Material</th>
                <th className="text-right px-4 py-2.5 font-semibold text-gray-600">Qty</th>
                <th className="text-right px-4 py-2.5 font-semibold text-gray-600">Rate</th>
                <th className="text-right px-4 py-2.5 font-semibold text-gray-600">Total</th>
              </tr>
            </thead>
            <tbody>
              {quote.breakdown_by_material.map((m, i) => (
                <tr
                  key={m.material_code}
                  className={`border-b border-gray-50 last:border-0 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}
                >
                  <td className="px-4 py-2.5">
                    <span className="font-medium text-gray-800">{m.material_code}</span>
                    {m.material_name && (
                      <span className="text-gray-400 ml-1.5">{m.material_name}</span>
                    )}
                    {m.rate_source_flag && (
                      <span className="ml-1.5 px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded text-[9px] font-semibold">
                        {m.rate_source_flag}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right text-gray-600">{m.total_required_units}</td>
                  <td className="px-4 py-2.5 text-right text-gray-500">{m.rate_fils} fils</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-gray-800">
                    {bhd(m.total_cost_fils)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
