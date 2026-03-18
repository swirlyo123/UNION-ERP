'use client';

import { useState } from 'react';
import { WorkPlanDetail, WorkPlanRowItem, updateRowActual } from '@/hooks/useWorkPlans';
import { EodStatusBadge } from './WorkPlanStatusBadge';

interface Props {
  plan: WorkPlanDetail;
  onUpdated: () => void;
}

const EOD_STATUS_OPTIONS = [
  { value: '', label: '— not set —' },
  { value: 'done', label: 'Done' },
  { value: 'partial', label: 'Partial' },
  { value: 'not_done', label: 'Not Done' },
];

function RowActualCell({
  row,
  planId,
  onUpdated,
}: {
  row: WorkPlanRowItem;
  planId: string;
  onUpdated: () => void;
}) {
  const [actual, setActual] = useState(row.actual_output ?? '');
  const [status, setStatus] = useState(row.eod_status ?? '');
  const [pushed, setPushed] = useState(row.pushed_to_date ?? '');
  const [remarks, setRemarks] = useState(row.remarks ?? '');
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await updateRowActual(planId, row.id, {
        actual_output: actual || undefined,
        eod_status: (status as 'done' | 'partial' | 'not_done') || undefined,
        pushed_to_date: pushed || undefined,
        remarks: remarks || undefined,
      });
      onUpdated();
    } catch {
      // mock: ignore
    } finally {
      setSaving(false);
    }
  }

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-3 py-2 text-xs text-gray-500 whitespace-nowrap">
        {row.scheduled_time ?? '—'}
      </td>
      <td className="px-3 py-2 text-xs font-medium">{row.mark ?? '—'}</td>
      <td className="px-3 py-2 text-xs">{row.item_description}</td>
      <td className="px-3 py-2 text-xs text-gray-600">{row.work_sequence ?? '—'}</td>
      <td className="px-3 py-2 text-xs">{row.planned_qty ?? '—'}</td>
      <td className="px-3 py-2">
        <input
          className="w-20 rounded border border-gray-300 px-1.5 py-0.5 text-xs"
          value={actual}
          onChange={(e) => setActual(e.target.value)}
          placeholder="Enter"
        />
      </td>
      <td className="px-3 py-2">
        <select
          className="rounded border border-gray-300 px-1.5 py-0.5 text-xs"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {EOD_STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </td>
      <td className="px-3 py-2">
        {(status === 'partial' || status === 'not_done') && (
          <input
            className="w-28 rounded border border-gray-300 px-1.5 py-0.5 text-xs"
            type="date"
            value={pushed}
            onChange={(e) => setPushed(e.target.value)}
          />
        )}
      </td>
      <td className="px-3 py-2">
        <input
          className="w-32 rounded border border-gray-300 px-1.5 py-0.5 text-xs"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Notes"
        />
      </td>
      <td className="px-3 py-2 text-xs text-gray-600">{row.assigned_to_name ?? '—'}</td>
      <td className="px-3 py-2">
        <button
          onClick={save}
          disabled={saving}
          className="rounded bg-violet-600 px-2 py-0.5 text-xs text-white hover:bg-violet-700 disabled:opacity-50"
        >
          {saving ? '...' : 'Save'}
        </button>
      </td>
    </tr>
  );
}

export function TargetPlanView({ plan, onUpdated }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-200">
        <p className="text-sm font-semibold text-gray-800">
          Target Plan — {plan.date} · {plan.start_time} start
        </p>
        <p className="text-xs text-gray-500 mt-0.5">Enter actual output at end of day</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Time</th>
              <th className="px-3 py-2 text-left font-medium">Mark</th>
              <th className="px-3 py-2 text-left font-medium">Item Description</th>
              <th className="px-3 py-2 text-left font-medium">Work Sequence</th>
              <th className="px-3 py-2 text-left font-medium">Planned Qty</th>
              <th className="px-3 py-2 text-left font-medium">Actual Output</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
              <th className="px-3 py-2 text-left font-medium">Push To</th>
              <th className="px-3 py-2 text-left font-medium">Remarks</th>
              <th className="px-3 py-2 text-left font-medium">Employee</th>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {plan.rows.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-6 text-center text-sm text-gray-400">
                  No rows added yet
                </td>
              </tr>
            ) : (
              plan.rows.map((row) => (
                <RowActualCell key={row.id} row={row} planId={plan.id} onUpdated={onUpdated} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function EodSummary({ plan }: { plan: WorkPlanDetail }) {
  const total = plan.rows.length;
  const done = plan.rows.filter((r) => r.eod_status === 'done').length;
  const pushed = plan.rows.filter((r) => r.pushed_to_date).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-200">
        <p className="text-sm font-semibold text-gray-800">EOD Report — {plan.date}</p>
      </div>

      {/* Metrics strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-gray-200">
        {[
          { label: 'Tasks Planned', value: total, color: 'text-gray-800' },
          { label: 'Completed', value: done, color: 'text-green-600' },
          { label: 'Pushed to Tomorrow', value: pushed, color: 'text-red-600' },
          { label: 'Completion', value: `${pct}%`, color: 'text-gray-800' },
        ].map((m) => (
          <div key={m.label} className="bg-white px-5 py-4">
            <p className="text-xs text-gray-500 mb-1">{m.label}</p>
            <p className={`text-2xl font-semibold ${m.color}`}>{m.value}</p>
          </div>
        ))}
      </div>

      {/* EOD table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Item</th>
              <th className="px-3 py-2 text-left font-medium">Planned</th>
              <th className="px-3 py-2 text-left font-medium">Actual</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
              <th className="px-3 py-2 text-left font-medium">Pushed To</th>
              <th className="px-3 py-2 text-left font-medium">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {plan.rows.map((row) => (
              <tr
                key={row.id}
                className={
                  row.eod_status === 'not_done' ? 'bg-red-50' :
                  row.eod_status === 'partial' ? 'bg-amber-50' : ''
                }
              >
                <td className="px-3 py-2 text-sm">{row.item_description}</td>
                <td className="px-3 py-2 text-xs text-gray-600">{row.planned_qty ?? '—'}</td>
                <td className="px-3 py-2 text-xs">{row.actual_output ?? '—'}</td>
                <td className="px-3 py-2">
                  <EodStatusBadge status={row.eod_status} />
                </td>
                <td className="px-3 py-2 text-xs">
                  {row.pushed_to_date ? (
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                      → {row.pushed_to_date}
                    </span>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-3 py-2 text-xs text-gray-600">{row.remarks ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
