'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useTasks, TaskRow, TaskFilters } from '@/hooks/useTasks';
import { TaskTable } from '@/components/tasks/TaskTable';
import { TaskFilterBar } from '@/components/tasks/TaskFilters';
import { Button } from '@/components/ui/Button';
import { exportTasksToXlsx } from '@/lib/exportTasks';
import TaskFormModal from '@/components/tasks/TaskFormModal';

export default function TasksPage() {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  const [filters, setFilters] = useState<TaskFilters>({ page: 1, limit: 50 });
  const [showForm, setShowForm] = useState(false);
  const [exporting, setExporting] = useState(false);

  const { data, meta, loading, error, reload } = useTasks(filters);

  function handleRowClick(task: TaskRow) {
    router.push(`/${locale}/tasks/${task.id}`);
  }

  async function handleExport() {
    setExporting(true);
    try {
      await exportTasksToXlsx(data);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <button
              onClick={() => router.push(`/${locale}/dashboard`)}
              className="mb-1 text-sm text-brand-600 hover:underline"
            >
              ← Dashboard
            </button>
            <h1 className="text-xl font-bold text-gray-900">Task Manager</h1>
            <p className="text-sm text-gray-500">
              Pending Points &amp; Team Tasks
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={handleExport}
              disabled={exporting || data.length === 0}
            >
              {exporting ? 'Exporting...' : '⬇ Export'}
            </Button>
            <Button onClick={() => setShowForm(true)}>+ New Task</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-4 px-6 py-6">
        {/* Stats strip */}
        <div className="grid grid-cols-4 gap-4">
          {(
            [
              { label: 'Total', val: meta.total, color: 'text-gray-900' },
              { label: 'Overdue', val: data.filter((t) => t.status === 'overdue').length, color: 'text-red-600' },
              { label: 'In Progress', val: data.filter((t) => t.status === 'in_progress').length, color: 'text-blue-600' },
              { label: 'Done', val: data.filter((t) => t.status === 'done').length, color: 'text-green-600' },
            ] as const
          ).map(({ label, val, color }) => (
            <div key={label} className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>
              <p className={`mt-1 text-2xl font-bold ${color}`}>{val}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <TaskFilterBar filters={filters} onChange={setFilters} />

        {/* Table */}
        {loading ? (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm ring-1 ring-gray-200">
            <p className="text-gray-400">Loading tasks...</p>
          </div>
        ) : error ? (
          <div className="rounded-xl bg-red-50 py-8 text-center ring-1 ring-red-200">
            <p className="text-red-600">{error}</p>
          </div>
        ) : (
          <TaskTable tasks={data} onRowClick={handleRowClick} />
        )}

        {/* Pagination */}
        {meta.pages > 1 && (
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              Page {meta.page} of {meta.pages} ({meta.total} tasks)
            </span>
            <div className="flex gap-2">
              <button
                disabled={meta.page <= 1}
                onClick={() => setFilters((f) => ({ ...f, page: (f.page ?? 1) - 1 }))}
                className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:opacity-40"
              >
                ← Prev
              </button>
              <button
                disabled={meta.page >= meta.pages}
                onClick={() => setFilters((f) => ({ ...f, page: (f.page ?? 1) + 1 }))}
                className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </main>

      {/* New Task Modal */}
      {showForm && (
        <TaskFormModal
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            reload();
          }}
        />
      )}
    </div>
  );
}
