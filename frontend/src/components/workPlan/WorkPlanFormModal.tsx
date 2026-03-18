'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { createWorkPlan } from '@/hooks/useWorkPlans';

interface RowDraft {
  row_number: number;
  mark: string;
  villas_target: string;
  item_description: string;
  work_sequence: string;
  has_cutting: boolean;
  has_milling: boolean;
  fabrication_qty: string;
  has_louver_fixing: boolean;
  planned_qty: string;
  scheduled_time: string;
}

function emptyRow(n: number): RowDraft {
  return {
    row_number: n,
    mark: '',
    villas_target: '',
    item_description: '',
    work_sequence: '',
    has_cutting: false,
    has_milling: false,
    fabrication_qty: '',
    has_louver_fixing: false,
    planned_qty: '',
    scheduled_time: '07:00',
  };
}

interface Props {
  onClose: () => void;
  onCreated: () => void;
}

export function WorkPlanFormModal({ onClose, onCreated }: Props) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [projectName, setProjectName] = useState('');
  const [startTime, setStartTime] = useState('07:00');
  const [rows, setRows] = useState<RowDraft[]>([emptyRow(1)]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateRow(idx: number, field: keyof RowDraft, value: string | boolean) {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  }

  function addRow() {
    setRows((prev) => [...prev, emptyRow(prev.length + 1)]);
  }

  function removeRow(idx: number) {
    setRows((prev) =>
      prev.filter((_, i) => i !== idx).map((r, i) => ({ ...r, row_number: i + 1 })),
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!projectName.trim()) { setError('Project name is required'); return; }
    setSaving(true);
    setError(null);
    try {
      const rowsPayload = rows
        .filter((r) => r.item_description.trim())
        .map((r) => ({
          row_number: r.row_number,
          mark: r.mark || undefined,
          villas_target: r.villas_target ? parseInt(r.villas_target, 10) : undefined,
          item_description: r.item_description,
          work_sequence: r.work_sequence || undefined,
          has_cutting: r.has_cutting,
          has_milling: r.has_milling,
          fabrication_qty: r.fabrication_qty || undefined,
          has_louver_fixing: r.has_louver_fixing,
          planned_qty: r.planned_qty || undefined,
          scheduled_time: r.scheduled_time || undefined,
        }));

      await createWorkPlan({
        date,
        project_name: projectName,
        start_time: startTime,
        rows: rowsPayload,
      });
      onCreated();
    } catch {
      setError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4">
      <div className="w-full max-w-5xl rounded-xl bg-white shadow-xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">New Work Allocation Plan</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* Plan header fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project / Site</label>
              <Input
                placeholder="e.g. Khadr Gardens"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
              <Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            </div>
          </div>

          {/* Rows table */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-700">Work Rows</h3>
              <button
                type="button"
                onClick={addRow}
                className="text-sm text-violet-600 hover:text-violet-800 font-medium"
              >
                + Add Row
              </button>
            </div>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full text-xs">
                <thead className="bg-gray-50">
                  <tr>
                    {['#', 'Mark', 'Villas', 'Item Description', 'Sequence', 'Cut', 'Mill', 'Fab Qty', 'Louver', 'Plan Qty', 'Time', ''].map(
                      (h) => (
                        <th key={h} className="px-2 py-2 text-left text-gray-500 font-medium whitespace-nowrap">
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-2 py-1 text-gray-400">{row.row_number}</td>
                      <td className="px-1 py-1">
                        <input
                          className="w-14 rounded border border-gray-300 px-1 py-0.5 text-xs"
                          value={row.mark}
                          onChange={(e) => updateRow(idx, 'mark', e.target.value)}
                          placeholder="D10"
                        />
                      </td>
                      <td className="px-1 py-1">
                        <input
                          className="w-12 rounded border border-gray-300 px-1 py-0.5 text-xs"
                          type="number"
                          value={row.villas_target}
                          onChange={(e) => updateRow(idx, 'villas_target', e.target.value)}
                          placeholder="73"
                        />
                      </td>
                      <td className="px-1 py-1">
                        <input
                          className="w-36 rounded border border-gray-300 px-1 py-0.5 text-xs"
                          value={row.item_description}
                          onChange={(e) => updateRow(idx, 'item_description', e.target.value)}
                          placeholder="Outer frames"
                          required
                        />
                      </td>
                      <td className="px-1 py-1">
                        <input
                          className="w-28 rounded border border-gray-300 px-1 py-0.5 text-xs"
                          value={row.work_sequence}
                          onChange={(e) => updateRow(idx, 'work_sequence', e.target.value)}
                          placeholder="Full fabrication"
                        />
                      </td>
                      <td className="px-2 py-1 text-center">
                        <input
                          type="checkbox"
                          checked={row.has_cutting}
                          onChange={(e) => updateRow(idx, 'has_cutting', e.target.checked)}
                        />
                      </td>
                      <td className="px-2 py-1 text-center">
                        <input
                          type="checkbox"
                          checked={row.has_milling}
                          onChange={(e) => updateRow(idx, 'has_milling', e.target.checked)}
                        />
                      </td>
                      <td className="px-1 py-1">
                        <input
                          className="w-16 rounded border border-gray-300 px-1 py-0.5 text-xs"
                          value={row.fabrication_qty}
                          onChange={(e) => updateRow(idx, 'fabrication_qty', e.target.value)}
                          placeholder="14 nos"
                        />
                      </td>
                      <td className="px-2 py-1 text-center">
                        <input
                          type="checkbox"
                          checked={row.has_louver_fixing}
                          onChange={(e) => updateRow(idx, 'has_louver_fixing', e.target.checked)}
                        />
                      </td>
                      <td className="px-1 py-1">
                        <input
                          className="w-16 rounded border border-gray-300 px-1 py-0.5 text-xs"
                          value={row.planned_qty}
                          onChange={(e) => updateRow(idx, 'planned_qty', e.target.value)}
                          placeholder="14 nos"
                        />
                      </td>
                      <td className="px-1 py-1">
                        <input
                          className="w-16 rounded border border-gray-300 px-1 py-0.5 text-xs"
                          type="time"
                          value={row.scheduled_time}
                          onChange={(e) => updateRow(idx, 'scheduled_time', e.target.value)}
                        />
                      </td>
                      <td className="px-2 py-1">
                        {rows.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeRow(idx)}
                            className="text-red-400 hover:text-red-600 text-sm"
                          >
                            ✕
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Draft'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
