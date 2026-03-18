'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getWorkPlan, WorkPlanDetail, updateWorkPlan, upsertRows, WorkPlanRowItem } from '@/hooks/useWorkPlans';
import { WorkPlanStatusBadge } from '@/components/workPlan/WorkPlanStatusBadge';
import { TargetPlanView, EodSummary } from '@/components/workPlan/TargetPlanView';
import { ApprovalFlow } from '@/components/workPlan/ApprovalFlow';
import { Button } from '@/components/ui/Button';

type Tab = 'allocation' | 'target' | 'eod' | 'approval';

const TABS: { key: Tab; label: string }[] = [
  { key: 'allocation', label: 'Work Allocation' },
  { key: 'target', label: 'Target Plan' },
  { key: 'eod', label: 'EOD Report' },
  { key: 'approval', label: 'Approval' },
];

function CheckIcon({ checked }: { checked: boolean }) {
  return (
    <span className={`text-sm ${checked ? 'text-green-600' : 'text-gray-300'}`}>
      {checked ? '✓' : '—'}
    </span>
  );
}

function AllocationTable({
  plan,
  onSubmit,
}: {
  plan: WorkPlanDetail;
  onSubmit: () => void;
}) {
  const [editingRows, setEditingRows] = useState<WorkPlanRowItem[]>(plan.rows);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setEditingRows(plan.rows);
  }, [plan.rows]);

  async function handleSave() {
    setSaving(true);
    try {
      await upsertRows(plan.id, editingRows.map((r) => ({
        row_number: r.row_number,
        mark: r.mark ?? undefined,
        villas_target: r.villas_target ?? undefined,
        item_description: r.item_description,
        work_sequence: r.work_sequence ?? undefined,
        has_cutting: r.has_cutting,
        has_milling: r.has_milling,
        fabrication_qty: r.fabrication_qty ?? undefined,
        has_louver_fixing: r.has_louver_fixing,
        planned_qty: r.planned_qty ?? undefined,
        scheduled_time: r.scheduled_time ?? undefined,
        remarks: r.remarks ?? undefined,
        assigned_to: r.assigned_to ?? undefined,
      })));
      onSubmit();
    } catch {
      // ignore
    } finally {
      setSaving(false);
    }
  }

  async function handleSendForApproval() {
    setSaving(true);
    try {
      await updateWorkPlan(plan.id, { status: 'submitted' });
      onSubmit();
    } catch {
      onSubmit();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
        <div>
          <p className="text-sm font-semibold text-gray-800">Work Allocation Plan</p>
          <p className="text-xs text-gray-500 mt-0.5">
            {plan.project_name} · {plan.date} · Prepared by: {plan.prepared_by_name}
          </p>
        </div>
        <WorkPlanStatusBadge status={plan.status} />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-3 py-2 text-left font-medium">#</th>
              <th className="px-3 py-2 text-left font-medium">Mark</th>
              <th className="px-3 py-2 text-left font-medium">Villas Target</th>
              <th className="px-3 py-2 text-left font-medium">Item Description</th>
              <th className="px-3 py-2 text-center font-medium">Cutting</th>
              <th className="px-3 py-2 text-center font-medium">Milling</th>
              <th className="px-3 py-2 text-left font-medium">Fabrication</th>
              <th className="px-3 py-2 text-center font-medium">Louver Fixing</th>
              <th className="px-3 py-2 text-left font-medium">Assigned To</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {plan.rows.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-6 text-center text-sm text-gray-400">
                  No rows yet — add rows when creating/editing
                </td>
              </tr>
            ) : (
              plan.rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 text-gray-500">{row.row_number}</td>
                  <td className="px-3 py-2 font-medium">{row.mark ?? '—'}</td>
                  <td className="px-3 py-2">{row.villas_target ?? '—'}</td>
                  <td className="px-3 py-2">{row.item_description}</td>
                  <td className="px-3 py-2 text-center">
                    <CheckIcon checked={row.has_cutting} />
                  </td>
                  <td className="px-3 py-2 text-center">
                    <CheckIcon checked={row.has_milling} />
                  </td>
                  <td className="px-3 py-2">{row.fabrication_qty ?? '—'}</td>
                  <td className="px-3 py-2 text-center">
                    <CheckIcon checked={row.has_louver_fixing} />
                  </td>
                  <td className="px-3 py-2 text-gray-600">{row.assigned_to_name ?? '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {plan.status === 'draft' && (
        <div className="flex justify-end gap-3 px-5 py-4 border-t border-gray-100">
          <Button variant="secondary" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Draft'}
          </Button>
          <Button onClick={handleSendForApproval} disabled={saving}>
            Send for Approval ↗
          </Button>
        </div>
      )}
    </div>
  );
}

export default function WorkPlanDetailPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params.locale as string) ?? 'en';
  const id = params.id as string;

  const [plan, setPlan] = useState<WorkPlanDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('allocation');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getWorkPlan(id);
      setPlan(data);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  if (loading || !plan) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <span className="text-sm text-gray-400">Loading...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push(`/${locale}/work-plans`)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ← Work Plans
            </button>
            <span className="text-gray-300">|</span>
            <h1 className="text-xl font-bold text-gray-900">{plan.project_name}</h1>
            <WorkPlanStatusBadge status={plan.status} />
          </div>
          <p className="text-sm text-gray-500">{plan.date}</p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-6">
        {/* Tabs */}
        <div className="mb-5 flex gap-1 rounded-xl bg-gray-200 p-1 w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'allocation' && (
          <AllocationTable plan={plan} onSubmit={load} />
        )}

        {activeTab === 'target' && (
          <TargetPlanView plan={plan} onUpdated={load} />
        )}

        {activeTab === 'eod' && (
          <EodSummary plan={plan} />
        )}

        {activeTab === 'approval' && (
          <ApprovalFlow planId={plan.id} approvals={plan.approvals} onUpdated={load} />
        )}
      </main>
    </div>
  );
}
