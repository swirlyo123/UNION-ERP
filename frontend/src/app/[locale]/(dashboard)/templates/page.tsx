'use client';

import { useState, useMemo } from 'react';
import { useTemplates } from '@/hooks/useTemplates';
import { TemplatePreview } from '@/components/project/TemplatePreview';

const TYPE_LABELS: Record<string, string> = {
  fixed: 'Fixed',
  sliding: 'Sliding',
  louver: 'Louver',
  door: 'Door',
};

const TYPE_COLORS: Record<string, string> = {
  fixed: 'bg-blue-50 text-blue-700',
  sliding: 'bg-green-50 text-green-700',
  louver: 'bg-orange-50 text-orange-700',
  door: 'bg-purple-50 text-purple-700',
};

export default function TemplatesPage() {
  const { templates, loading } = useTemplates();
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const types = ['all', 'fixed', 'sliding', 'louver', 'door'];

  const filtered = useMemo(() => {
    return templates.filter((t) => {
      const matchType = activeType === 'all' || t.design_type === activeType;
      const q = search.toLowerCase();
      const matchSearch = !q || t.code.toLowerCase().includes(q) || t.name.toLowerCase().includes(q);
      return matchType && matchSearch;
    });
  }, [templates, search, activeType]);

  return (
    <div className="min-h-full">
      {/* Toolbar */}
      <div className="px-8 py-5 border-b border-gray-100 bg-white flex items-center gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Search code or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-8 w-56 px-3 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <div className="flex items-center gap-1.5">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`h-7 px-3 text-[11px] font-medium rounded-full transition-colors ${
                activeType === type
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {type === 'all' ? `All (${templates.length})` : TYPE_LABELS[type]}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-gray-400">{filtered.length} templates</span>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setView('grid')}
              className={`px-2.5 py-1.5 text-xs transition-colors ${view === 'grid' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-2.5 py-1.5 text-xs transition-colors ${view === 'list' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      <div className="px-8 py-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-sm">No templates match</div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <div className="flex justify-center mb-3">
                  <TemplatePreview template={t} width={100} height={72} />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-bold text-gray-900">{t.code}</p>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${TYPE_COLORS[t.design_type]}`}>
                      {TYPE_LABELS[t.design_type]}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 leading-tight line-clamp-2">{t.name}</p>
                  <p className="text-[10px] text-gray-400 mt-1.5">
                    {t.default_width_mm} × {t.default_height_mm} mm
                  </p>
                  {t.system && (
                    <p className="text-[10px] text-indigo-400 mt-0.5">{t.system}</p>
                  )}
                  {t.panel_count > 1 && (
                    <p className="text-[10px] text-gray-400">{t.panel_count} panels</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 font-semibold text-gray-500">Preview</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500">Code</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500">Type</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500">System</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-500">Size (mm)</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-500">Panels</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-2">
                      <TemplatePreview template={t} width={56} height={40} />
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-gray-800">{t.code}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{t.name}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${TYPE_COLORS[t.design_type]}`}>
                        {TYPE_LABELS[t.design_type]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{t.system ?? '—'}</td>
                    <td className="px-4 py-3 text-right text-gray-600">
                      {t.default_width_mm} × {t.default_height_mm}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-500">{t.panel_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
