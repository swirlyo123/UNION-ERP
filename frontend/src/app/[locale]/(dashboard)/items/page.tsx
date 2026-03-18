'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useItems, useItemBuilder } from '@/hooks/useItems';
import { useMaterials } from '@/hooks/useMaterials';
import { LibraryItem, LibraryItemMaterial, Material, MaterialCategory, MaterialUnit } from '@erp/shared';

// ─── helpers ─────────────────────────────────────────────────────────────────

function bhd(fils: number) {
  return `BHD ${(fils / 1000).toFixed(3)}`;
}

function bhdFromFils(fils: number) {
  return (fils / 1000).toFixed(3);
}

function filsFromBhd(bhd: string): number {
  return Math.round(parseFloat(bhd) * 1000) || 0;
}

// ─── Searchable material combobox ─────────────────────────────────────────────

function MaterialCombobox({
  materials,
  value,
  onChange,
  onAddNew,
}: {
  materials: Material[];
  value: string;
  onChange: (code: string) => void;
  onAddNew: () => void;
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = materials.find((m) => m.code === value);

  const filtered = useMemo(() => {
    if (!query) return materials;
    const q = query.toLowerCase();
    return materials.filter(
      (m) =>
        m.code.toLowerCase().includes(q) ||
        m.name.toLowerCase().includes(q),
    );
  }, [materials, query]);

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 min-w-[200px]">
      <div
        className={`flex items-center h-9 px-3 text-xs border rounded-lg cursor-pointer bg-white ${
          open ? 'border-indigo-400 ring-2 ring-indigo-200' : 'border-gray-200'
        }`}
        onClick={() => setOpen((o) => !o)}
      >
        {selected ? (
          <span className="text-gray-800 flex-1 truncate">
            <span className="font-semibold">{selected.code}</span>
            <span className="text-gray-400 ml-1">— {selected.name}</span>
            <span className="text-indigo-600 ml-2 font-medium">{bhd(selected.rate_fils)}</span>
          </span>
        ) : (
          <span className="text-gray-400 flex-1">Search material...</span>
        )}
        <span className="text-gray-400 ml-2">▾</span>
      </div>

      {open && (
        <div className="absolute z-30 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <input
              autoFocus
              type="text"
              placeholder="Search by code or name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-7 px-2 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-400"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="max-h-52 overflow-y-auto">
            {filtered.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-4">No match</p>
            ) : (
              filtered.map((m) => (
                <button
                  key={m.code}
                  onClick={() => { onChange(m.code); setQuery(''); setOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs hover:bg-indigo-50 flex items-center justify-between gap-2 ${
                    m.code === value ? 'bg-indigo-50' : ''
                  }`}
                >
                  <span>
                    <span className="font-semibold text-gray-800">{m.code}</span>
                    <span className="text-gray-500 ml-1.5">{m.name}</span>
                    {m.unit && <span className="text-gray-400 ml-1">({m.unit})</span>}
                    {m.weight_gm && (
                      <span className="text-gray-400 ml-1">· {m.weight_gm}g/m</span>
                    )}
                  </span>
                  <span
                    className={`font-semibold shrink-0 ${
                      m.rate_fils === 0 ? 'text-red-500' : 'text-indigo-600'
                    }`}
                  >
                    {bhd(m.rate_fils)}
                  </span>
                </button>
              ))
            )}
          </div>
          <div className="border-t border-gray-100 p-1.5">
            <button
              onClick={() => { setOpen(false); onAddNew(); }}
              className="w-full text-left px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 rounded-lg"
            >
              + Add new material to catalogue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Material row in the table ─────────────────────────────────────────────────

function MaterialRow({
  m,
  onRemove,
  onUpdateRate,
}: {
  m: LibraryItemMaterial;
  onRemove: () => void;
  onUpdateRate: (overrideRate: number) => void;
}) {
  const [overriding, setOverriding] = useState(false);
  const [draftRate, setDraftRate] = useState(bhdFromFils(m.unit_rate_fils));
  const hasZeroRate = m.unit_rate_fils === 0;

  function commitRateOverride() {
    const fils = filsFromBhd(draftRate);
    onUpdateRate(fils);
    setOverriding(false);
  }

  return (
    <tr className={`border-b border-gray-50 last:border-0 group ${hasZeroRate ? 'bg-red-50/40' : ''}`}>
      {/* Material */}
      <td className="px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <div>
            <p className="font-semibold text-gray-800">{m.material_code}</p>
            {m.material_name && (
              <p className="text-gray-400 text-[10px] leading-tight">{m.material_name}</p>
            )}
          </div>
          {hasZeroRate && (
            <span
              title="Rate is zero — cost will not be calculated correctly"
              className="ml-1 px-1.5 py-0.5 bg-red-100 text-red-600 rounded text-[9px] font-bold"
            >
              NO RATE
            </span>
          )}
        </div>
      </td>

      {/* Qty */}
      <td className="px-3 py-2.5 text-right text-gray-600">{m.quantity}</td>

      {/* Rate (BHD) with override */}
      <td className="px-3 py-2.5 text-right">
        {overriding ? (
          <div className="flex items-center justify-end gap-1">
            <input
              autoFocus
              type="number"
              step="0.001"
              value={draftRate}
              onChange={(e) => setDraftRate(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') commitRateOverride(); if (e.key === 'Escape') setOverriding(false); }}
              className="w-24 h-6 px-2 text-xs border border-indigo-400 rounded-md focus:outline-none text-right"
            />
            <button onClick={commitRateOverride} className="text-indigo-600 text-[10px] font-bold hover:underline">✓</button>
            <button onClick={() => setOverriding(false)} className="text-gray-400 text-[10px] hover:underline">✕</button>
          </div>
        ) : (
          <button
            onClick={() => { setDraftRate(bhdFromFils(m.unit_rate_fils)); setOverriding(true); }}
            title="Click to override rate"
            className={`text-xs font-medium hover:underline decoration-dashed ${
              hasZeroRate ? 'text-red-500' : 'text-gray-700 hover:text-indigo-600'
            }`}
          >
            {bhd(m.unit_rate_fils)}
            <span className="ml-1 text-[9px] text-gray-300 group-hover:text-indigo-300">✎</span>
          </button>
        )}
      </td>

      {/* Total */}
      <td className={`px-3 py-2.5 text-right font-semibold ${hasZeroRate ? 'text-red-400' : 'text-gray-800'}`}>
        {hasZeroRate ? '—' : bhd(m.total_cost_fils)}
      </td>

      {/* Remove */}
      <td className="px-3 py-2.5 text-right">
        <button
          onClick={onRemove}
          className="text-gray-200 hover:text-red-400 transition-colors"
        >
          ✕
        </button>
      </td>
    </tr>
  );
}

// ─── Add Material to catalogue modal ─────────────────────────────────────────

function AddMaterialModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (code: string) => void;
}) {
  const { createMaterial } = useMaterials();
  const [form, setForm] = useState({
    code: '',
    name: '',
    category: MaterialCategory.Accessory as MaterialCategory,
    unit: MaterialUnit.Pcs as MaterialUnit,
    rateBhd: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit() {
    if (!form.code.trim() || !form.name.trim() || !form.rateBhd) return;
    setSaving(true);
    setError('');
    const mat = await createMaterial({
      code: form.code.trim().toUpperCase(),
      name: form.name.trim(),
      category: form.category,
      unit: form.unit,
      rate_fils: filsFromBhd(form.rateBhd),
    });
    setSaving(false);
    if (mat) {
      onCreated(mat.code);
      onClose();
    } else {
      setError('Code already exists or server error');
    }
  }

  const categories = Object.values(MaterialCategory);
  const units = Object.values(MaterialUnit);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-sm mx-4 bg-white rounded-2xl shadow-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-gray-900">Add Material to Catalogue</h2>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Code</label>
            <input
              autoFocus
              type="text"
              placeholder="e.g. E2099"
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
              className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 uppercase"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
            <input
              type="text"
              placeholder="e.g. Corner Bracket"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as MaterialCategory }))}
              className="w-full h-9 px-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Unit</label>
            <select
              value={form.unit}
              onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value as MaterialUnit }))}
              className="w-full h-9 px-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {units.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-gray-500 mb-1">Rate (BHD)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">BHD</span>
              <input
                type="number"
                step="0.001"
                placeholder="0.000"
                value={form.rateBhd}
                onChange={(e) => setForm((f) => ({ ...f, rateBhd: e.target.value }))}
                className="w-full h-9 pl-10 pr-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {error && <p className="text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 h-9 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!form.code.trim() || !form.name.trim() || !form.rateBhd || saving}
            className="flex-1 h-9 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {saving ? 'Saving...' : 'Add to Catalogue'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function ItemsPage() {
  const { locale: _locale } = useParams<{ locale: string }>();
  const { items, loading, refetch } = useItems();
  const { materials, refetch: refetchMaterials } = useMaterials();
  const { createItem, addMaterial, removeMaterial, deleteItem, loading: saving, error } = useItemBuilder();

  // item list state
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<'gate' | 'door' | 'custom'>('custom');
  const [activeItem, setActiveItem] = useState<LibraryItem | null>(null);

  // add material state
  const [matCode, setMatCode] = useState('');
  const [matQty, setMatQty] = useState<number>(1);
  const [overrideEnabled, setOverrideEnabled] = useState(false);
  const [overrideRateBhd, setOverrideRateBhd] = useState('');
  const [showAddMaterial, setShowAddMaterial] = useState(false);

  const selectedMaterial = materials.find((m) => m.code === matCode);

  // Keep activeItem in sync after refetch
  async function refetchAndSync(itemId: string) {
    await refetch();
    // re-read from fresh list
    setActiveItem((prev) => {
      if (!prev || prev.id !== itemId) return prev;
      return prev; // will be overwritten by the next refetch
    });
  }

  async function handleCreate() {
    if (!newName.trim()) return;
    const item = await createItem({ name: newName.trim(), category: newCategory });
    if (item) {
      setNewName('');
      setShowCreate(false);
      await refetch();
      setActiveItem(item);
    }
  }

  async function handleAddMaterial() {
    if (!activeItem || !matCode || matQty <= 0) return;
    const overrideRate = overrideEnabled ? filsFromBhd(overrideRateBhd) : undefined;
    const updated = await addMaterial(activeItem.id, {
      material_code: matCode,
      quantity: matQty,
      override_rate_fils: overrideRate,
    });
    if (updated) {
      setActiveItem(updated);
      setMatCode('');
      setMatQty(1);
      setOverrideEnabled(false);
      setOverrideRateBhd('');
      await refetchAndSync(activeItem.id);
    }
  }

  async function handleRemoveMaterial(materialCode: string) {
    if (!activeItem) return;
    const updated = await removeMaterial(activeItem.id, materialCode);
    if (updated) {
      setActiveItem(updated);
      await refetchAndSync(activeItem.id);
    }
  }

  async function handleUpdateRate(materialCode: string, overrideRate: number) {
    if (!activeItem) return;
    const updated = await addMaterial(activeItem.id, {
      material_code: materialCode,
      quantity: activeItem.materials.find((m) => m.material_code === materialCode)?.quantity ?? 1,
      override_rate_fils: overrideRate,
    });
    if (updated) {
      setActiveItem(updated);
      await refetchAndSync(activeItem.id);
    }
  }

  async function handleDelete(id: string) {
    const ok = await deleteItem(id);
    if (ok) {
      if (activeItem?.id === id) setActiveItem(null);
      await refetch();
    }
  }

  const totalWithWarnings = activeItem?.materials.filter((m) => m.unit_rate_fils === 0).length ?? 0;
  const liveTotalFils = activeItem?.materials.reduce((sum, m) => sum + m.total_cost_fils, 0) ?? 0;

  // Preview cost for new material row
  const previewCostFils = (() => {
    if (!matCode || matQty <= 0) return null;
    const rate = overrideEnabled ? filsFromBhd(overrideRateBhd) : (selectedMaterial?.rate_fils ?? 0);
    return Math.round(rate * matQty);
  })();

  return (
    <div className="min-h-full">
      <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100 bg-white">
        <div />
        <button
          onClick={() => setShowCreate(true)}
          className="h-8 px-4 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          + New Item
        </button>
      </div>

      <main className="px-8 py-6 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
        {/* ── Left: item list ── */}
        <div className="space-y-2">
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
              <p className="text-2xl mb-2">🧱</p>
              <p className="text-sm font-medium text-gray-600">No items yet</p>
              <p className="text-xs text-gray-400 mt-1">Click &quot;+ New Item&quot; to get started</p>
            </div>
          ) : (
            items.map((item) => {
              const warnings = item.materials.filter((m) => m.unit_rate_fils === 0).length;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveItem(item)}
                  className={`cursor-pointer bg-white rounded-xl border px-4 py-3 flex items-center justify-between transition-all ${
                    activeItem?.id === item.id
                      ? 'border-indigo-400 shadow-sm ring-1 ring-indigo-400'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-800">{item.name}</p>
                      {warnings > 0 && (
                        <span className="px-1.5 py-0.5 bg-red-100 text-red-600 rounded text-[9px] font-bold">
                          {warnings} ⚠
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {item.category} · {item.materials.length} material{item.materials.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-bold text-indigo-600">{bhd(item.total_cost_fils)}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                      className="text-gray-300 hover:text-red-400 transition-colors text-base"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* ── Right: item builder ── */}
        <div>
          {activeItem ? (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              {/* Item header */}
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-gray-900">{activeItem.name}</h2>
                  <p className="text-xs text-gray-400 mt-0.5 capitalize">{activeItem.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">Total Cost</p>
                  <p className="text-2xl font-bold text-indigo-600">{bhd(liveTotalFils)}</p>
                  {totalWithWarnings > 0 && (
                    <p className="text-[10px] text-red-500 mt-0.5">
                      ⚠ {totalWithWarnings} material{totalWithWarnings !== 1 ? 's' : ''} with zero rate
                    </p>
                  )}
                </div>
              </div>

              {/* Materials table */}
              <div className="px-6 py-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Materials</h3>
                {activeItem.materials.length === 0 ? (
                  <div className="py-8 text-center border border-dashed border-gray-200 rounded-xl">
                    <p className="text-sm text-gray-400">No materials added yet</p>
                    <p className="text-xs text-gray-300 mt-1">Use the form below to add materials</p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-gray-100 overflow-hidden">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="text-left px-3 py-2.5 font-semibold text-gray-600">Material</th>
                          <th className="text-right px-3 py-2.5 font-semibold text-gray-600">Qty</th>
                          <th className="text-right px-3 py-2.5 font-semibold text-gray-600">
                            Rate (BHD)
                            <span className="ml-1 text-[9px] text-gray-300 font-normal">click to edit</span>
                          </th>
                          <th className="text-right px-3 py-2.5 font-semibold text-gray-600">Total</th>
                          <th className="px-3 py-2.5"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeItem.materials.map((m) => (
                          <MaterialRow
                            key={m.material_code}
                            m={m}
                            onRemove={() => handleRemoveMaterial(m.material_code)}
                            onUpdateRate={(rate) => handleUpdateRate(m.material_code, rate)}
                          />
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-gray-50 border-t border-gray-100">
                          <td colSpan={3} className="px-3 py-2.5 text-xs font-semibold text-gray-500 text-right">
                            Total
                          </td>
                          <td className="px-3 py-2.5 text-right text-sm font-bold text-indigo-600">
                            {bhd(liveTotalFils)}
                          </td>
                          <td></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                )}
              </div>

              {/* Add material form */}
              <div className="px-6 pb-6 pt-2 border-t border-gray-100 space-y-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-2">Add Material</h3>

                {error && (
                  <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}

                <div className="flex items-center gap-2 flex-wrap">
                  <MaterialCombobox
                    materials={materials}
                    value={matCode}
                    onChange={(code) => {
                      setMatCode(code);
                      const m = materials.find((m) => m.code === code);
                      if (m && !overrideEnabled) setOverrideRateBhd(bhdFromFils(m.rate_fils));
                    }}
                    onAddNew={() => setShowAddMaterial(true)}
                  />

                  <label className="flex items-center gap-1.5 text-xs text-gray-500">
                    Qty
                    <input
                      type="number"
                      value={matQty}
                      min={0.001}
                      step={0.001}
                      onChange={(e) => setMatQty(parseFloat(e.target.value) || 1)}
                      className="w-20 h-9 px-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                  </label>
                </div>

                {/* Rate info + override */}
                {matCode && (
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <span>Catalogue rate:</span>
                      <span className={`font-semibold ${(selectedMaterial?.rate_fils ?? 0) === 0 ? 'text-red-500' : 'text-gray-700'}`}>
                        {selectedMaterial ? bhd(selectedMaterial.rate_fils) : '—'}
                      </span>
                      {(selectedMaterial?.rate_fils ?? 0) === 0 && (
                        <span className="text-red-400 text-[10px]">⚠ zero rate — override recommended</span>
                      )}
                    </div>
                    <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={overrideEnabled}
                        onChange={(e) => {
                          setOverrideEnabled(e.target.checked);
                          if (e.target.checked && selectedMaterial) {
                            setOverrideRateBhd(bhdFromFils(selectedMaterial.rate_fils));
                          }
                        }}
                        className="rounded"
                      />
                      Override rate
                    </label>
                    {overrideEnabled && (
                      <div className="relative">
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-400">BHD</span>
                        <input
                          autoFocus
                          type="number"
                          step="0.001"
                          value={overrideRateBhd}
                          onChange={(e) => setOverrideRateBhd(e.target.value)}
                          className="w-28 h-7 pl-8 pr-2 text-xs border border-indigo-400 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Cost preview + add button */}
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-400">
                    {previewCostFils !== null && (
                      <>
                        Preview: <span className="font-semibold text-gray-700">{bhd(previewCostFils)}</span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={handleAddMaterial}
                    disabled={!matCode || matQty <= 0 || saving}
                    className="h-9 px-5 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                  >
                    {saving ? 'Adding...' : '+ Add to Item'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-16 flex flex-col items-center gap-3 text-center">
              <p className="text-3xl">🧱</p>
              <p className="text-sm font-medium text-gray-500">Select an item to edit</p>
              <p className="text-xs text-gray-400">Or create a new one with &quot;+ New Item&quot;</p>
            </div>
          )}
        </div>
      </main>

      {/* Create item modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-sm mx-4 bg-white rounded-2xl shadow-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-gray-900">New Item</h2>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Item Name</label>
              <input
                type="text"
                placeholder="e.g. Gate Type A"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleCreate(); }}
                autoFocus
                className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as 'gate' | 'door' | 'custom')}
                className="w-full h-9 px-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="gate">Gate</option>
                <option value="door">Door</option>
                <option value="custom">Custom</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setShowCreate(false); setNewName(''); }}
                className="flex-1 h-9 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                disabled={!newName.trim() || saving}
                className="flex-1 h-9 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
              >
                {saving ? 'Creating...' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add material to catalogue modal */}
      {showAddMaterial && (
        <AddMaterialModal
          onClose={() => setShowAddMaterial(false)}
          onCreated={(code) => {
            refetchMaterials();
            setMatCode(code);
          }}
        />
      )}
    </div>
  );
}
