'use client';

import { TaskStatus, TaskPriority } from '@erp/shared';
import { TaskFilters } from '@/hooks/useTasks';

const STATUSES: TaskStatus[] = ['pending', 'in_progress', 'done', 'overdue'];
const PRIORITIES: TaskPriority[] = ['urgent', 'high', 'medium', 'low'];

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  done: 'Done',
  overdue: 'Overdue',
};

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  urgent: 'Urgent',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

interface Props {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
}

export function TaskFilterBar({ filters, onChange }: Props) {
  const set = (patch: Partial<TaskFilters>) => onChange({ ...filters, ...patch, page: 1 });

  const hasFilters = filters.status || filters.priority || filters.search || filters.from_date || filters.to_date;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200">
      {/* Search */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={filters.search ?? ''}
        onChange={(e) => set({ search: e.target.value || undefined })}
        className="h-9 min-w-[200px] flex-1 rounded-lg border border-gray-300 px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      />

      {/* Status */}
      <select
        value={filters.status ?? ''}
        onChange={(e) => set({ status: (e.target.value as TaskStatus) || undefined })}
        className="h-9 rounded-lg border border-gray-300 px-2 text-sm focus:border-brand-500 focus:outline-none"
      >
        <option value="">All Statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABELS[s]}
          </option>
        ))}
      </select>

      {/* Priority */}
      <select
        value={filters.priority ?? ''}
        onChange={(e) => set({ priority: (e.target.value as TaskPriority) || undefined })}
        className="h-9 rounded-lg border border-gray-300 px-2 text-sm focus:border-brand-500 focus:outline-none"
      >
        <option value="">All Priorities</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {PRIORITY_LABELS[p]}
          </option>
        ))}
      </select>

      {/* Date range */}
      <input
        type="date"
        value={filters.from_date ?? ''}
        onChange={(e) => set({ from_date: e.target.value || undefined })}
        className="h-9 rounded-lg border border-gray-300 px-2 text-sm focus:border-brand-500 focus:outline-none"
        title="From date"
      />
      <span className="text-sm text-gray-400">–</span>
      <input
        type="date"
        value={filters.to_date ?? ''}
        onChange={(e) => set({ to_date: e.target.value || undefined })}
        className="h-9 rounded-lg border border-gray-300 px-2 text-sm focus:border-brand-500 focus:outline-none"
        title="To date"
      />

      {/* Clear */}
      {hasFilters && (
        <button
          onClick={() => onChange({ page: 1, limit: 50 })}
          className="h-9 rounded-lg px-3 text-sm text-gray-500 hover:text-gray-900 underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
