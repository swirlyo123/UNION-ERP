'use client';

import { Template, LibraryItem } from '@erp/shared';
import { TemplatePreview } from './TemplatePreview';

export type BuilderItem =
  | {
      key: string;
      type: 'template';
      template: Template;
      width_mm: number;
      height_mm: number;
      quantity: number;
    }
  | {
      key: string;
      type: 'custom';
      name: string;
      rate_fils: number;
      quantity: number;
    }
  | {
      key: string;
      type: 'saved_item';
      item: LibraryItem;
      quantity: number;
    };

interface Props {
  item: BuilderItem;
  onChange: (updated: BuilderItem) => void;
  onRemove: () => void;
}

export function ItemRow({ item, onChange, onRemove }: Props) {
  if (item.type === 'template') {
    return (
      <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
        {/* Preview */}
        <div className="shrink-0">
          <TemplatePreview template={item.template} width={72} height={52} />
        </div>

        {/* Info + inputs */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-gray-800">{item.template.code}</p>
              <p className="text-xs text-gray-500 leading-tight mt-0.5">{item.template.name}</p>
            </div>
            <button
              onClick={onRemove}
              className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none shrink-0"
              aria-label="Remove"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <label className="flex items-center gap-1.5 text-xs text-gray-500">
              W (mm)
              <input
                type="number"
                value={item.width_mm}
                min={100}
                max={10000}
                onChange={(e) => onChange({ ...item, width_mm: parseInt(e.target.value) || item.width_mm })}
                className="w-20 h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-gray-500">
              H (mm)
              <input
                type="number"
                value={item.height_mm}
                min={100}
                max={10000}
                onChange={(e) => onChange({ ...item, height_mm: parseInt(e.target.value) || item.height_mm })}
                className="w-20 h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-gray-500">
              Qty
              <input
                type="number"
                value={item.quantity}
                min={1}
                max={9999}
                onChange={(e) => onChange({ ...item, quantity: parseInt(e.target.value) || 1 })}
                className="w-16 h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </label>
          </div>
        </div>
      </div>
    );
  }

  // Saved library item
  if (item.type === 'saved_item') {
    return (
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-indigo-100 shadow-sm">
        <div className="w-[72px] h-[52px] shrink-0 bg-indigo-50 rounded-lg border border-indigo-200 flex items-center justify-center">
          <span className="text-xl">🧱</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div>
              <p className="text-sm font-semibold text-gray-800">{item.item.name}</p>
              <p className="text-xs text-indigo-600 font-medium">
                BHD {(item.item.total_cost_fils / 1000).toFixed(3)} / unit
              </p>
            </div>
            <button
              onClick={onRemove}
              className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
              aria-label="Remove"
            >
              ✕
            </button>
          </div>
          <label className="flex items-center gap-1.5 text-xs text-gray-500">
            Qty
            <input
              type="number"
              value={item.quantity}
              min={1}
              onChange={(e) => onChange({ ...item, quantity: parseInt(e.target.value) || 1 })}
              className="w-16 h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </label>
        </div>
      </div>
    );
  }

  // Custom item
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-dashed border-gray-300 shadow-sm">
      <div className="w-[72px] h-[52px] shrink-0 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center">
        <span className="text-xl">✏️</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Custom Item</p>
          <button
            onClick={onRemove}
            className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
            aria-label="Remove"
          >
            ✕
          </button>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Item name..."
            value={item.name}
            onChange={(e) => onChange({ ...item, name: e.target.value })}
            className="flex-1 min-w-[140px] h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <label className="flex items-center gap-1.5 text-xs text-gray-500">
            Rate (fils)
            <input
              type="number"
              value={item.rate_fils}
              min={0}
              onChange={(e) => onChange({ ...item, rate_fils: parseInt(e.target.value) || 0 })}
              className="w-24 h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </label>
          <label className="flex items-center gap-1.5 text-xs text-gray-500">
            Qty
            <input
              type="number"
              value={item.quantity}
              min={1}
              onChange={(e) => onChange({ ...item, quantity: parseInt(e.target.value) || 1 })}
              className="w-16 h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
