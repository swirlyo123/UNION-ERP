'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useQuotationBuilder } from '@/hooks/useQuotations';
import { useTemplates } from '@/hooks/useTemplates';
import { useItems } from '@/hooks/useItems';
import { QuotePanel } from '@/components/project/QuotePanel';
import { TemplateSelector } from '@/components/project/TemplateSelector';
import { ItemRow, BuilderItem } from '@/components/project/ItemRow';
import { QuotationItemInput, Template, LibraryItem } from '@erp/shared';

// ─── helpers ──────────────────────────────────────────────────────────────────

let _keyCounter = 0;
function newKey() {
  return `item-${++_keyCounter}-${Date.now()}`;
}

function builderItemsToInput(items: BuilderItem[]): QuotationItemInput[] {
  return items.map((item): QuotationItemInput => {
    if (item.type === 'template') {
      return {
        type: 'template',
        template_id: item.template.id,
        width_mm: item.width_mm,
        height_mm: item.height_mm,
        quantity: item.quantity,
      };
    }
    if (item.type === 'saved_item') {
      return {
        type: 'saved_item',
        item_id: item.item.id,
        quantity: item.quantity,
      };
    }
    // custom
    return {
      type: 'custom',
      name: item.name,
      rate_fils: item.rate_fils,
      quantity: item.quantity,
    };
  });
}

// ─── Custom item modal ─────────────────────────────────────────────────────────

function CustomItemModal({
  onAdd,
  onClose,
}: {
  onAdd: (item: BuilderItem) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [rateBhd, setRateBhd] = useState('');
  const [qty, setQty] = useState(1);

  function handleAdd() {
    if (!name.trim()) return;
    onAdd({
      key: newKey(),
      type: 'custom',
      name: name.trim(),
      rate_fils: Math.round(parseFloat(rateBhd || '0') * 1000) || 0,
      quantity: qty,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-sm mx-4 bg-white rounded-2xl shadow-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-gray-900">Add Custom Item</h2>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Item Name</label>
          <input
            autoFocus
            type="text"
            placeholder="e.g. Special Bracket"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
            className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Rate (BHD)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">BHD</span>
            <input
              type="number"
              step="0.001"
              placeholder="0.000"
              value={rateBhd}
              onChange={(e) => setRateBhd(e.target.value)}
              className="w-full h-9 pl-10 pr-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Quantity</label>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(parseInt(e.target.value) || 1)}
            className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 h-9 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={!name.trim()}
            className="flex-1 h-9 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            Add Item
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Saved items panel ─────────────────────────────────────────────────────────

function SavedItemsPanel({
  items,
  onSelect,
  onClose,
}: {
  items: LibraryItem[];
  onSelect: (item: LibraryItem) => void;
  onClose: () => void;
}) {
  const [search, setSearch] = useState('');
  const filtered = items.filter((i) =>
    !search || i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-lg mx-4 bg-white rounded-2xl shadow-2xl flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Saved Items Library</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">✕</button>
        </div>
        <div className="px-6 py-3 border-b border-gray-100">
          <input
            autoFocus
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
          {filtered.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-10">No items found</p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => { onSelect(item); onClose(); }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all text-left"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5 capitalize">{item.category} · {item.materials.length} material{item.materials.length !== 1 ? 's' : ''}</p>
                </div>
                <p className="text-sm font-bold text-indigo-600">BHD {(item.total_cost_fils / 1000).toFixed(3)}</p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function QuotationBuilderPage() {
  const { locale, id, quoteId } = useParams<{ locale: string; id: string; quoteId: string }>();
  const router = useRouter();

  const { detail, loading, saving, error, save } = useQuotationBuilder(id, quoteId);
  const { templates } = useTemplates();
  const { items: libraryItems } = useItems();

  const [builderItems, setBuilderItems] = useState<BuilderItem[]>([]);
  const [initialized, setInitialized] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showSavedItems, setShowSavedItems] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);

  // Initialize builder items from loaded detail (once)
  if (!initialized && detail && !loading) {
    const loaded: BuilderItem[] = (detail.items as Array<{
      item_type: string;
      template?: Template;
      width_mm: number | null;
      height_mm: number | null;
      quantity: number;
      saved_item?: LibraryItem;
      custom_name: string | null;
      custom_rate_fils: number | null;
    }>).map((qi) => {
      if (qi.item_type === 'template' && qi.template) {
        return {
          key: newKey(),
          type: 'template' as const,
          template: qi.template,
          width_mm: qi.width_mm ?? qi.template.default_width_mm,
          height_mm: qi.height_mm ?? qi.template.default_height_mm,
          quantity: qi.quantity,
        };
      }
      if (qi.item_type === 'saved_item' && qi.saved_item) {
        return {
          key: newKey(),
          type: 'saved_item' as const,
          item: qi.saved_item,
          quantity: qi.quantity,
        };
      }
      return {
        key: newKey(),
        type: 'custom' as const,
        name: qi.custom_name ?? 'Custom Item',
        rate_fils: qi.custom_rate_fils ?? 0,
        quantity: qi.quantity,
      };
    });
    setBuilderItems(loaded);
    setInitialized(true);
  }

  const addTemplate = useCallback((t: Template) => {
    setBuilderItems((prev) => [
      ...prev,
      {
        key: newKey(),
        type: 'template',
        template: t,
        width_mm: t.default_width_mm,
        height_mm: t.default_height_mm,
        quantity: 1,
      },
    ]);
  }, []);

  const addSavedItem = useCallback((item: LibraryItem) => {
    setBuilderItems((prev) => [
      ...prev,
      { key: newKey(), type: 'saved_item', item, quantity: 1 },
    ]);
  }, []);

  const addCustom = useCallback((item: BuilderItem) => {
    setBuilderItems((prev) => [...prev, item]);
  }, []);

  const updateItem = useCallback((key: string, updated: BuilderItem) => {
    setBuilderItems((prev) => prev.map((i) => (i.key === key ? updated : i)));
  }, []);

  const removeItem = useCallback((key: string) => {
    setBuilderItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const handleSave = async () => {
    const result = await save(builderItemsToInput(builderItems));
    if (result) {
      // saved successfully — stay on page to show updated quote
    }
  };

  const handleSaveExit = async () => {
    await save(builderItemsToInput(builderItems));
    router.push(`/${locale}/projects/${id}`);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="flex-none px-6 py-3.5 border-b border-gray-100 bg-white flex items-center gap-4">
        <Link
          href={`/${locale}/projects/${id}`}
          className="text-gray-400 hover:text-gray-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>

        <div className="flex-1 min-w-0">
          {detail ? (
            <>
              <h1 className="text-sm font-bold text-gray-900">{detail.quotation.name}</h1>
              <p className="text-xs text-gray-400">{detail.project.client_name} · {detail.project.project_name}</p>
            </>
          ) : (
            <div className="h-4 w-40 bg-gray-100 rounded animate-pulse" />
          )}
        </div>

        <div className="flex items-center gap-2">
          {error && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-1.5">{error}</p>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="h-8 px-4 text-xs font-medium border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button
            onClick={handleSaveExit}
            disabled={saving}
            className="h-8 px-4 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            Save & Exit
          </button>
        </div>
      </div>

      {/* Two-column body */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT: Items panel */}
        <div className="flex-1 flex flex-col overflow-hidden border-r border-gray-100">
          {/* Add item bar */}
          <div className="flex-none px-5 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
            <button
              onClick={() => setShowTemplateSelector(true)}
              className="h-8 px-3 text-xs font-medium bg-white border border-gray-200 text-gray-700 rounded-lg hover:border-indigo-400 hover:text-indigo-600 transition-colors inline-flex items-center gap-1.5"
            >
              <span className="text-indigo-400">⊞</span> Template
            </button>
            <button
              onClick={() => setShowSavedItems(true)}
              className="h-8 px-3 text-xs font-medium bg-white border border-gray-200 text-gray-700 rounded-lg hover:border-indigo-400 hover:text-indigo-600 transition-colors inline-flex items-center gap-1.5"
            >
              <span className="text-indigo-400">🧱</span> Saved Item
            </button>
            <button
              onClick={() => setShowCustomModal(true)}
              className="h-8 px-3 text-xs font-medium bg-white border border-gray-200 text-gray-700 rounded-lg hover:border-indigo-400 hover:text-indigo-600 transition-colors inline-flex items-center gap-1.5"
            >
              <span className="text-indigo-400">+</span> Custom
            </button>
            <span className="ml-auto text-xs text-gray-400">{builderItems.length} item{builderItems.length !== 1 ? 's' : ''}</span>
          </div>

          {/* Items list */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : builderItems.length === 0 ? (
              <div className="flex flex-col items-center py-24 gap-4 text-center">
                <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-2xl">📋</div>
                <p className="text-sm font-medium text-gray-500">No items yet</p>
                <p className="text-xs text-gray-400">Add templates, saved items, or custom entries above</p>
              </div>
            ) : (
              builderItems.map((item) => (
                <ItemRow
                  key={item.key}
                  item={item}
                  onChange={(updated) => updateItem(item.key, updated)}
                  onRemove={() => removeItem(item.key)}
                />
              ))
            )}
          </div>
        </div>

        {/* RIGHT: Live quote panel */}
        <div className="w-[420px] flex-none flex flex-col overflow-hidden">
          <div className="flex-none px-5 py-3 bg-gray-50 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Live Quote</p>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4">
            {detail?.quote ? (
              <QuotePanel quote={detail.quote} />
            ) : (
              <div className="flex flex-col items-center py-20 gap-3 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl">💰</div>
                <p className="text-sm font-medium text-gray-400">No quote calculated yet</p>
                <p className="text-xs text-gray-300">Save your items to generate the quote</p>
                <button
                  onClick={handleSave}
                  disabled={saving || builderItems.length === 0}
                  className="mt-2 h-8 px-4 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                  {saving ? 'Calculating...' : 'Calculate Quote'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showTemplateSelector && (
        <TemplateSelector
          templates={templates}
          onSelect={addTemplate}
          onClose={() => setShowTemplateSelector(false)}
        />
      )}
      {showSavedItems && (
        <SavedItemsPanel
          items={libraryItems}
          onSelect={addSavedItem}
          onClose={() => setShowSavedItems(false)}
        />
      )}
      {showCustomModal && (
        <CustomItemModal
          onAdd={addCustom}
          onClose={() => setShowCustomModal(false)}
        />
      )}
    </div>
  );
}
