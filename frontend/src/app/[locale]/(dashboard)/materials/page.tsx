'use client';

import { useState, useMemo } from 'react';
import { useMaterials } from '@/hooks/useMaterials';

function bhd(fils: number) {
  return `BHD ${(fils / 1000).toFixed(3)}`;
}

const CATEGORY_COLORS: Record<string, string> = {
  aluminium: 'bg-blue-50 text-blue-700',
  accessory: 'bg-purple-50 text-purple-700',
  glass: 'bg-cyan-50 text-cyan-700',
  consumable: 'bg-orange-50 text-orange-700',
  wood: 'bg-amber-50 text-amber-700',
};

export default function MaterialsPage() {
  const { materials, loading } = useMaterials();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(materials.map((m) => m.category)))],
    [materials],
  );

  const filtered = useMemo(() => {
    return materials.filter((m) => {
      const matchCat = activeCategory === 'all' || m.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q || m.code.toLowerCase().includes(q) || m.name.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [materials, search, activeCategory]);

  const flagged = filtered.filter((m) => m.rate_source_flag);
  const zeroRate = filtered.filter((m) => m.rate_fils === 0);

  return (
    <div className="min-h-full">
      {/* Toolbar */}
      <div className="px-8 py-5 border-b border-gray-100 bg-white flex items-center gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Search by code or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-8 w-64 px-3 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <div className="flex items-center gap-1.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`h-7 px-3 text-[11px] font-medium rounded-full transition-colors capitalize ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat === 'all' ? `All (${materials.length})` : cat}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3 text-xs text-gray-400">
          {flagged.length > 0 && (
            <span className="px-2 py-1 bg-yellow-50 text-yellow-700 rounded-lg font-medium">
              {flagged.length} unconfirmed rate{flagged.length !== 1 ? 's' : ''}
            </span>
          )}
          {zeroRate.length > 0 && (
            <span className="px-2 py-1 bg-red-50 text-red-600 rounded-lg font-medium">
              {zeroRate.length} zero rate{zeroRate.length !== 1 ? 's' : ''}
            </span>
          )}
          <span>{filtered.length} materials</span>
        </div>
      </div>

      {/* Table */}
      <div className="px-8 py-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 font-semibold text-gray-500 w-32">Code</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500 w-28">Category</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500 w-16">Unit</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-500 w-28">Rate</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-500 w-24">Stock</th>
                  <th className="px-4 py-3 w-20"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-16 text-gray-400">
                      No materials match your search
                    </td>
                  </tr>
                ) : (
                  filtered.map((m) => {
                    const isZero = m.rate_fils === 0;
                    return (
                      <tr
                        key={m.id}
                        className={`border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors ${isZero ? 'bg-red-50/30' : ''}`}
                      >
                        <td className="px-4 py-3 font-mono font-semibold text-gray-800">{m.code}</td>
                        <td className="px-4 py-3 text-gray-700">{m.name}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${CATEGORY_COLORS[m.category] ?? 'bg-gray-100 text-gray-600'}`}>
                            {m.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500 uppercase">{m.unit}</td>
                        <td className="px-4 py-3 text-right">
                          <span className={`font-semibold ${isZero ? 'text-red-500' : 'text-gray-800'}`}>
                            {isZero ? '—' : bhd(m.rate_fils)}
                          </span>
                          {m.rate_source_flag && (
                            <span className="ml-1.5 px-1.5 py-0.5 bg-yellow-100 text-yellow-700 rounded text-[9px] font-bold">
                              {m.rate_source_flag}
                            </span>
                          )}
                          {isZero && (
                            <span className="ml-1.5 px-1.5 py-0.5 bg-red-100 text-red-600 rounded text-[9px] font-bold">
                              NO RATE
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right text-gray-500">
                          {m.stock_qty > 0 ? (
                            <span className="text-green-600 font-medium">{m.stock_qty}</span>
                          ) : (
                            <span className="text-gray-300">0</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right text-gray-300">
                          {m.bar_length_m && <span className="text-[10px]">{m.bar_length_m}m</span>}
                          {m.weight_gm && <span className="text-[10px] ml-1">{m.weight_gm}g/m</span>}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
