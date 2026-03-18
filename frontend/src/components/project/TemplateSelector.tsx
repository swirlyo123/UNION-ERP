'use client';

import { useState } from 'react';
import { Template } from '@erp/shared';
import { TemplatePreview } from './TemplatePreview';

interface Props {
  templates: Template[];
  onSelect: (t: Template) => void;
  onClose: () => void;
}

const TYPE_LABELS: Record<string, string> = {
  fixed: 'Fixed Windows',
  sliding: 'Sliding Windows',
  louver: 'Louver Doors',
  door: 'Glass Doors',
};

export function TemplateSelector({ templates, onSelect, onClose }: Props) {
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState<string>('all');

  const types = ['all', ...Object.keys(TYPE_LABELS)];

  const filtered = templates.filter((t) => {
    const matchType = activeType === 'all' || t.design_type === activeType;
    const q = search.toLowerCase();
    const matchSearch = !q || t.code.toLowerCase().includes(q) || t.name.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl mx-4 bg-white rounded-2xl shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Select Template</h2>
            <p className="text-sm text-gray-500 mt-0.5">{templates.length} templates available</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Filters */}
        <div className="px-6 py-4 border-b border-gray-100 space-y-3">
          <input
            type="text"
            placeholder="Search by code or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <div className="flex gap-2 flex-wrap">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  activeType === type
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type === 'all' ? 'All Types' : TYPE_LABELS[type]}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {filtered.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-12">No templates match your search</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {filtered.map((t) => (
                <button
                  key={t.id}
                  onClick={() => { onSelect(t); onClose(); }}
                  className="group flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50/50 hover:shadow-sm transition-all text-left"
                >
                  <TemplatePreview template={t} width={90} height={60} />
                  <div className="w-full">
                    <p className="text-xs font-bold text-gray-800 group-hover:text-indigo-700">{t.code}</p>
                    <p className="text-[10px] text-gray-500 leading-tight mt-0.5 line-clamp-2">{t.name}</p>
                    <p className="text-[10px] text-gray-400 mt-1">
                      {t.default_width_mm} × {t.default_height_mm} mm
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
