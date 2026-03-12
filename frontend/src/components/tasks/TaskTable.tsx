'use client';

import { TaskRow } from '@/hooks/useTasks';
import { StatusBadge, PriorityBadge } from './StatusBadge';

function fmt(dateStr: string | null): string {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

interface Props {
  tasks: TaskRow[];
  onRowClick: (task: TaskRow) => void;
}

export function TaskTable({ tasks, onRowClick }: Props) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl bg-white py-16 text-center shadow-sm ring-1 ring-gray-200">
        <p className="text-gray-500">No tasks found</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl shadow-sm ring-1 ring-gray-200">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {[
                'SI No',
                'Project / Division',
                'Start Date',
                'Task Description',
                'Purpose',
                'Assigned By',
                'Status',
                'Priority',
                'End Date',
                'Remarks',
              ].map((col) => (
                <th
                  key={col}
                  className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 bg-white">
            {tasks.map((task, idx) => {
              const isOverdue = task.status === 'overdue';
              return (
                <tr
                  key={task.id}
                  onClick={() => onRowClick(task)}
                  className={`cursor-pointer transition-colors hover:bg-gray-50 ${isOverdue ? 'bg-red-50' : ''}`}
                >
                  <td className="px-4 py-3 text-gray-500">{idx + 1}</td>

                  <td className="px-4 py-3 font-medium text-gray-900">
                    {task.project_division ?? '—'}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                    {fmt(task.start_date)}
                  </td>

                  <td className="max-w-[220px] px-4 py-3">
                    <p className="truncate font-medium text-gray-900" title={task.title}>
                      {task.title}
                    </p>
                    {task.description && (
                      <p className="truncate text-xs text-gray-400" title={task.description}>
                        {task.description}
                      </p>
                    )}
                  </td>

                  <td className="max-w-[160px] px-4 py-3">
                    <p className="truncate text-gray-600" title={task.purpose ?? ''}>
                      {task.purpose ?? '—'}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                    {task.assigned_by_name ?? '—'}
                  </td>

                  <td className="px-4 py-3">
                    <StatusBadge status={task.status} />
                  </td>

                  <td className="px-4 py-3">
                    <PriorityBadge priority={task.priority} />
                  </td>

                  <td
                    className={`whitespace-nowrap px-4 py-3 ${isOverdue ? 'font-semibold text-red-600' : 'text-gray-600'}`}
                  >
                    {fmt(task.due_date)}
                  </td>

                  <td className="max-w-[160px] px-4 py-3">
                    <p className="truncate text-gray-600" title={task.remarks ?? ''}>
                      {task.remarks ?? '—'}
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
