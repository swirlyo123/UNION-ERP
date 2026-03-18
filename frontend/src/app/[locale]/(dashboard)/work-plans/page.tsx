'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useWorkPlans } from '@/hooks/useWorkPlans';
import { WorkPlanStatusBadge } from '@/components/workPlan/WorkPlanStatusBadge';
import { WorkPlanFormModal } from '@/components/workPlan/WorkPlanFormModal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { WorkPlanStatusType } from '@erp/shared';

const STATUS_OPTIONS: { value: '' | WorkPlanStatusType; label: string }[] = [
  { value: '', label: 'All Statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'approved', label: 'Approved' },
];

export default function WorkPlansPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params.locale as string) ?? 'en';

  const [statusFilter, setStatusFilter] = useState<'' | WorkPlanStatusType>('');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const { data, loading, reload } = useWorkPlans({
    status: statusFilter || undefined,
    project_name: search || undefined,
  });

  function fmt(d: string) {
    return new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push(`/${locale}/dashboard`)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ← Dashboard
            </button>
            <span className="text-gray-300">|</span>
            <h1 className="text-xl font-bold text-gray-900">Work Allocation Plans</h1>
          </div>
          <Button onClick={() => setShowModal(true)}>+ New Plan</Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-6">
        {/* Stats strip */}
        <div className="mb-5 grid grid-cols-3 gap-4">
          {[
            { label: 'Total Plans', value: data.length, color: 'text-gray-800' },
            { label: 'Pending Approval', value: data.filter((p) => p.status === 'submitted').length, color: 'text-amber-600' },
            { label: 'Approved', value: data.filter((p) => p.status === 'approved').length, color: 'text-green-600' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-4 flex flex-wrap gap-3">
          <Input
            placeholder="Search project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-52"
          />
          <select
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as '' | WorkPlanStatusType)}
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {(search || statusFilter) && (
            <button
              className="text-sm text-violet-600 hover:text-violet-800"
              onClick={() => { setSearch(''); setStatusFilter(''); }}
            >
              Clear
            </button>
          )}
        </div>

        {/* Table */}
        <div className="rounded-xl bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-sm text-gray-400">
              Loading...
            </div>
          ) : data.length === 0 ? (
            <div className="flex items-center justify-center py-16 text-sm text-gray-400">
              No work plans found
            </div>
          ) : (
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Project / Site</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Start Time</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Prepared By</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((plan) => (
                  <tr
                    key={plan.id}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => router.push(`/${locale}/work-plans/${plan.id}`)}
                  >
                    <td className="px-4 py-3 font-medium">{fmt(plan.date)}</td>
                    <td className="px-4 py-3">{plan.project_name}</td>
                    <td className="px-4 py-3 text-gray-600">{plan.start_time}</td>
                    <td className="px-4 py-3 text-gray-600">{plan.prepared_by_name}</td>
                    <td className="px-4 py-3">
                      <WorkPlanStatusBadge status={plan.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-xs text-violet-600 font-medium">View →</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {showModal && (
        <WorkPlanFormModal
          onClose={() => setShowModal(false)}
          onCreated={() => { setShowModal(false); reload(); }}
        />
      )}
    </div>
  );
}
