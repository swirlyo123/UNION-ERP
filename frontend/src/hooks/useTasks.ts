'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { TaskStatus, TaskPriority } from '@erp/shared';

export interface TaskRow {
  id: string;
  title: string;
  description: string | null;
  purpose: string | null;
  project_division: string | null;
  category: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  assigned_by: string;
  assigned_by_name: string;
  assignee_ids: string[];
  assignee_names: string[];
  start_date: string | null;
  due_date: string | null;
  remarks: string | null;
  attachments: string[];
  created_at: string;
  updated_at: string;
}

export interface TaskComment {
  id: string;
  task_id: string;
  user_id: string;
  user_name: string;
  content: string;
  created_at: string;
}

export interface TaskReminder {
  id: string;
  task_id: string;
  remind_at: string;
  channel: string;
  sent_at: string | null;
  created_at: string;
}

export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  assignee_id?: string;
  search?: string;
  from_date?: string;
  to_date?: string;
  page?: number;
  limit?: number;
}

interface TasksResponse {
  data: TaskRow[];
  meta: { total: number; page: number; limit: number; pages: number };
}

// --- Mock data for when backend is not running ---
const MOCK_TASKS: TaskRow[] = [
  {
    id: '1',
    title: 'Follow up on Riffa villa quote',
    description: 'Client requested revision on aluminium windows',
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
    remarks: 'Client prefers WhatsApp contact',
    attachments: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Submit VAT return for February',
    description: null,
    purpose: 'Regulatory compliance',
    project_division: 'Accounting',
    category: 'Finance',
    priority: 'high',
    status: 'in_progress',
    assigned_by: 'dev',
    assigned_by_name: 'Admin',
    assignee_ids: ['dev'],
    assignee_names: ['Admin'],
    start_date: '2026-03-01',
    due_date: '2026-03-20',
    remarks: null,
    attachments: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Order aluminium profile stock',
    description: 'Reorder 6063-T5 profile — stock below reorder level',
    purpose: 'Prevent production stoppage',
    project_division: 'Operations',
    category: 'Procurement',
    priority: 'high',
    status: 'done',
    assigned_by: 'dev',
    assigned_by_name: 'Admin',
    assignee_ids: ['dev'],
    assignee_names: ['Admin'],
    start_date: '2026-03-05',
    due_date: '2026-03-12',
    remarks: 'Supplier: AlGhurair',
    attachments: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Site measurement — Manama tower',
    description: 'Take measurements for curtain wall installation',
    purpose: 'Prepare accurate quote',
    project_division: 'Installation',
    category: 'Site Visit',
    priority: 'medium',
    status: 'overdue',
    assigned_by: 'dev',
    assigned_by_name: 'Admin',
    assignee_ids: ['dev'],
    assignee_names: ['Admin'],
    start_date: '2026-03-01',
    due_date: '2026-03-08',
    remarks: 'Contact: Mohammed +97332112233',
    attachments: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

async function fetchTasks(filters: TaskFilters): Promise<TasksResponse> {
  try {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params.set(k, String(v));
    });
    const res = await api.get<TasksResponse>(`/tasks?${params}`);
    return res.data;
  } catch {
    // Backend not running — return mock data
    const filtered = MOCK_TASKS.filter((t) => {
      if (filters.status && t.status !== filters.status) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !t.title.toLowerCase().includes(q) &&
          !(t.project_division ?? '').toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
    return { data: filtered, meta: { total: filtered.length, page: 1, limit: 50, pages: 1 } };
  }
}

export function useTasks(filters: TaskFilters = {}) {
  const [data, setData] = useState<TaskRow[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 50, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchTasks(filters);
      setData(res.data);
      setMeta(res.meta);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id: string, status: TaskStatus) => {
    try {
      await api.patch(`/tasks/${id}/status`, { status });
      setData((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    } catch {
      // Mock: just update locally
      setData((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
    } catch {
      // ignore if backend not running
    }
    setData((prev) => prev.filter((t) => t.id !== id));
  };

  return { data, meta, loading, error, reload: load, updateStatus, deleteTask };
}

export async function createTask(body: Record<string, unknown>): Promise<TaskRow> {
  const res = await api.post<TaskRow>('/tasks', body);
  return res.data;
}

export async function updateTask(id: string, body: Record<string, unknown>): Promise<TaskRow> {
  const res = await api.patch<TaskRow>(`/tasks/${id}`, body);
  return res.data;
}

export async function getTask(id: string): Promise<TaskRow> {
  const res = await api.get<TaskRow>(`/tasks/${id}`);
  return res.data;
}

export async function getComments(taskId: string): Promise<TaskComment[]> {
  const res = await api.get<TaskComment[]>(`/tasks/${taskId}/comments`);
  return res.data;
}

export async function addComment(taskId: string, content: string): Promise<TaskComment> {
  const res = await api.post<TaskComment>(`/tasks/${taskId}/comments`, { content });
  return res.data;
}
