'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getTask, getComments, addComment, TaskRow, TaskComment } from '@/hooks/useTasks';
import { StatusBadge, PriorityBadge } from '@/components/tasks/StatusBadge';
import { Button } from '@/components/ui/Button';
import TaskFormModal from '@/components/tasks/TaskFormModal';
import api from '@/lib/api';
import { TaskStatus } from '@erp/shared';

// Mock detail for when backend is not running
const MOCK_TASK: TaskRow = {
  id: '1',
  title: 'Follow up on Riffa villa quote',
  description: 'Client requested revision on aluminium windows. Previous quote was BHD 4,200. Client wants to explore sliding vs casement options.',
  purpose: 'Close the deal before month end',
  project_division: 'Sales',
  category: 'Follow-up',
  priority: 'urgent',
  status: 'pending',
  assigned_by: 'dev',
  assigned_by_name: 'Admin',
  assignee_ids: ['dev'],
  assignee_names: ['Admin'],
  start_date: '2026-03-10',
  due_date: '2026-03-15',
  remarks: 'Client prefers WhatsApp contact. Best time: morning.',
  attachments: [],
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

function fmt(dateStr: string | null | undefined): string {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function fmtDateTime(dt: string): string {
  return new Date(dt).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const STATUS_OPTIONS: TaskStatus[] = ['pending', 'in_progress', 'done', 'overdue'];
const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  done: 'Done',
  overdue: 'Overdue',
};

export default function TaskDetailPage() {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const taskId = params.id as string;

  const [task, setTask] = useState<TaskRow | null>(null);
  const [comments, setComments] = useState<TaskComment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [postingComment, setPostingComment] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [changingStatus, setChangingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadTask();
    loadComments();
  }, [taskId]); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadTask() {
    setLoading(true);
    try {
      const t = await getTask(taskId);
      setTask(t);
    } catch {
      setTask(MOCK_TASK);
    } finally {
      setLoading(false);
    }
  }

  async function loadComments() {
    try {
      const c = await getComments(taskId);
      setComments(c);
    } catch {
      setComments([]);
    }
  }

  async function handleStatusChange(status: TaskStatus) {
    if (!task) return;
    setChangingStatus(true);
    try {
      await api.patch(`/tasks/${task.id}/status`, { status });
      setTask((t) => (t ? { ...t, status } : t));
    } catch {
      setTask((t) => (t ? { ...t, status } : t));
    } finally {
      setChangingStatus(false);
    }
  }

  async function handlePostComment(e: React.FormEvent) {
    e.preventDefault();
    if (!commentText.trim()) return;
    setPostingComment(true);
    try {
      const comment = await addComment(taskId, commentText.trim());
      setComments((c) => [...c, comment]);
      setCommentText('');
    } catch {
      // Mock: add locally
      setComments((c) => [
        ...c,
        {
          id: Date.now().toString(),
          task_id: taskId,
          user_id: 'dev',
          user_name: 'Admin',
          content: commentText.trim(),
          created_at: new Date().toISOString(),
        },
      ]);
      setCommentText('');
    } finally {
      setPostingComment(false);
    }
  }

  async function handleDelete() {
    if (!task) return;
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    setDeleting(true);
    try {
      await api.delete(`/tasks/${task.id}`);
    } catch {
      // ignore
    }
    router.push(`/${locale}/tasks`);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-400">Loading task...</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500">Task not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div>
            <button
              onClick={() => router.push(`/${locale}/tasks`)}
              className="mb-1 text-sm text-brand-600 hover:underline"
            >
              ← Task Manager
            </button>
            <h1 className="max-w-xl text-lg font-bold text-gray-900">{task.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => setShowEdit(true)}>
              Edit
            </Button>
            <Button
              variant="secondary"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-6 py-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Left: main info */}
          <div className="col-span-2 space-y-5">
            {/* Meta strip */}
            <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              {task.project_division && (
                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 ring-1 ring-purple-200">
                  {task.project_division}
                </span>
              )}
              {task.category && (
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                  {task.category}
                </span>
              )}
            </div>

            {/* Quick status change */}
            <div className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
              <p className="mb-3 text-sm font-medium text-gray-700">Quick Status Change</p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.filter((s) => s !== task.status).map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    disabled={changingStatus}
                    className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:border-brand-500 hover:text-brand-600 disabled:opacity-50"
                  >
                    → {STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            {task.description && (
              <div className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
                <p className="mb-2 text-sm font-semibold text-gray-700">Description</p>
                <p className="whitespace-pre-wrap text-sm text-gray-700">{task.description}</p>
              </div>
            )}

            {/* Purpose */}
            {task.purpose && (
              <div className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
                <p className="mb-2 text-sm font-semibold text-gray-700">Purpose</p>
                <p className="text-sm text-gray-700">{task.purpose}</p>
              </div>
            )}

            {/* Comments */}
            <div className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
              <p className="mb-4 text-sm font-semibold text-gray-700">
                Comments ({comments.length})
              </p>

              {comments.length === 0 ? (
                <p className="text-sm text-gray-400">No comments yet. Be the first to comment.</p>
              ) : (
                <div className="space-y-4">
                  {comments.map((c) => (
                    <div key={c.id} className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                        {c.user_name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-medium text-gray-900">{c.user_name}</span>
                          <span className="text-xs text-gray-400">{fmtDateTime(c.created_at)}</span>
                        </div>
                        <p className="mt-1 whitespace-pre-wrap text-sm text-gray-700">{c.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Comment form */}
              <form onSubmit={handlePostComment} className="mt-4 flex gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                <Button type="submit" disabled={postingComment || !commentText.trim()}>
                  {postingComment ? '...' : 'Post'}
                </Button>
              </form>
            </div>
          </div>

          {/* Right: sidebar */}
          <div className="space-y-4">
            {/* Details card */}
            <div className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
              <p className="mb-3 text-sm font-semibold text-gray-700">Details</p>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-400">Assigned By</dt>
                  <dd className="mt-0.5 font-medium text-gray-800">{task.assigned_by_name ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-400">Assignees</dt>
                  <dd className="mt-0.5 font-medium text-gray-800">
                    {task.assignee_names?.join(', ') ?? '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-400">Start Date</dt>
                  <dd className="mt-0.5 text-gray-700">{fmt(task.start_date)}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-400">Due Date</dt>
                  <dd className={`mt-0.5 font-medium ${task.status === 'overdue' ? 'text-red-600' : 'text-gray-700'}`}>
                    {fmt(task.due_date)}
                  </dd>
                </div>
                {task.remarks && (
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-gray-400">Remarks</dt>
                    <dd className="mt-0.5 text-gray-700">{task.remarks}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs uppercase tracking-wide text-gray-400">Created</dt>
                  <dd className="mt-0.5 text-gray-500">{fmtDateTime(task.created_at)}</dd>
                </div>
              </dl>
            </div>

            {/* Attachments */}
            {task.attachments.length > 0 && (
              <div className="rounded-xl bg-white px-5 py-4 shadow-sm ring-1 ring-gray-200">
                <p className="mb-3 text-sm font-semibold text-gray-700">
                  Attachments ({task.attachments.length})
                </p>
                <ul className="space-y-1">
                  {task.attachments.map((url, i) => (
                    <li key={i}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-brand-600 hover:underline"
                      >
                        File {i + 1}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </main>

      {showEdit && (
        <TaskFormModal
          task={task}
          onClose={() => setShowEdit(false)}
          onSaved={() => {
            setShowEdit(false);
            loadTask();
          }}
        />
      )}
    </div>
  );
}
