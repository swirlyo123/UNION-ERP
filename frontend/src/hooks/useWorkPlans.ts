'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import {
  WorkPlanStatusType,
  EodRowStatusType,
  ApprovalRoleType,
} from '@erp/shared';

export interface WorkPlanRow {
  id: string;
  date: string;
  project_name: string;
  start_time: string;
  prepared_by: string;
  prepared_by_name: string;
  status: WorkPlanStatusType;
  created_at: string;
  updated_at: string;
}

export interface WorkPlanRowItem {
  id: string;
  work_plan_id: string;
  row_number: number;
  mark: string | null;
  villas_target: number | null;
  item_description: string;
  work_sequence: string | null;
  has_cutting: boolean;
  has_milling: boolean;
  fabrication_qty: string | null;
  has_louver_fixing: boolean;
  planned_qty: string | null;
  scheduled_time: string | null;
  actual_output: string | null;
  eod_status: EodRowStatusType | null;
  pushed_to_date: string | null;
  remarks: string | null;
  assigned_to: string | null;
  assigned_to_name: string | null;
}

export interface WorkPlanApproval {
  id: string;
  work_plan_id: string;
  approver_role: ApprovalRoleType;
  approver_name: string;
  approver_id: string | null;
  status: 'pending' | 'signed';
  signed_at: string | null;
  created_at: string;
}

export interface WorkPlanDetail extends WorkPlanRow {
  rows: WorkPlanRowItem[];
  approvals: WorkPlanApproval[];
}

export interface WorkPlanFilters {
  status?: WorkPlanStatusType;
  from_date?: string;
  to_date?: string;
  project_name?: string;
  page?: number;
  limit?: number;
}

interface WorkPlansResponse {
  data: WorkPlanRow[];
  meta: { total: number; page: number; limit: number; pages: number };
}

// --- Mock data ---
const MOCK_PLANS: WorkPlanRow[] = [
  {
    id: '1',
    date: '2026-03-12',
    project_name: 'Khadr Gardens',
    start_time: '07:00',
    prepared_by: 'dev',
    prepared_by_name: 'Mr. Anurag',
    status: 'draft',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    date: '2026-03-13',
    project_name: 'Manama Tower',
    start_time: '07:00',
    prepared_by: 'dev',
    prepared_by_name: 'Mr. Anurag',
    status: 'submitted',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    date: '2026-03-11',
    project_name: 'Riffa Villa',
    start_time: '08:00',
    prepared_by: 'dev',
    prepared_by_name: 'Mr. Binoy Mohan',
    status: 'approved',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const MOCK_DETAIL: WorkPlanDetail = {
  ...MOCK_PLANS[0],
  rows: [
    {
      id: 'r1',
      work_plan_id: '1',
      row_number: 1,
      mark: 'D10',
      villas_target: 73,
      item_description: 'Outer frames',
      work_sequence: 'Cutting (double-head)',
      has_cutting: true,
      has_milling: false,
      fabrication_qty: null,
      has_louver_fixing: false,
      planned_qty: '73 villas',
      scheduled_time: '07:00',
      actual_output: '58 villas',
      eod_status: 'partial',
      pushed_to_date: '2026-03-13',
      remarks: null,
      assigned_to: null,
      assigned_to_name: 'Binoy Mohanan',
    },
    {
      id: 'r2',
      work_plan_id: '1',
      row_number: 2,
      mark: 'D10',
      villas_target: null,
      item_description: 'SMP Boxes fabrication',
      work_sequence: 'Full fabrication',
      has_cutting: false,
      has_milling: false,
      fabrication_qty: '14 nos',
      has_louver_fixing: false,
      planned_qty: '14 nos',
      scheduled_time: '07:00',
      actual_output: '14 nos',
      eod_status: 'done',
      pushed_to_date: null,
      remarks: null,
      assigned_to: null,
      assigned_to_name: 'Gourishankar',
    },
    {
      id: 'r3',
      work_plan_id: '1',
      row_number: 3,
      mark: 'D10',
      villas_target: null,
      item_description: 'Milling',
      work_sequence: 'Milling only',
      has_cutting: false,
      has_milling: true,
      fabrication_qty: null,
      has_louver_fixing: false,
      planned_qty: '20 nos',
      scheduled_time: '09:00',
      actual_output: '0',
      eod_status: 'not_done',
      pushed_to_date: '2026-03-13',
      remarks: 'Machine down',
      assigned_to: null,
      assigned_to_name: 'Binoy Mohanan',
    },
  ],
  approvals: [
    { id: 'a1', work_plan_id: '1', approver_role: 'preparer', approver_name: 'Mr. Anurag', approver_id: null, status: 'signed', signed_at: new Date().toISOString(), created_at: new Date().toISOString() },
    { id: 'a2', work_plan_id: '1', approver_role: 'supervisor', approver_name: 'Mr. Binoy Mohan', approver_id: null, status: 'signed', signed_at: new Date().toISOString(), created_at: new Date().toISOString() },
    { id: 'a3', work_plan_id: '1', approver_role: 'manager', approver_name: 'Mr. Anil Shet', approver_id: null, status: 'signed', signed_at: new Date().toISOString(), created_at: new Date().toISOString() },
    { id: 'a4', work_plan_id: '1', approver_role: 'hr', approver_name: 'HR', approver_id: null, status: 'pending', signed_at: null, created_at: new Date().toISOString() },
  ],
};

export function useWorkPlans(filters: WorkPlanFilters = {}) {
  const [data, setData] = useState<WorkPlanRow[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 50, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== '') params.set(k, String(v));
      });
      const res = await api.get<WorkPlansResponse>(`/work-plans?${params}`);
      setData(res.data.data);
      setMeta(res.data.meta);
    } catch {
      const filtered = MOCK_PLANS.filter((p) => {
        if (filters.status && p.status !== filters.status) return false;
        if (filters.project_name) {
          const q = filters.project_name.toLowerCase();
          if (!p.project_name.toLowerCase().includes(q)) return false;
        }
        return true;
      });
      setData(filtered);
      setMeta({ total: filtered.length, page: 1, limit: 50, pages: 1 });
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    load();
  }, [load]);

  return { data, meta, loading, error, reload: load };
}

export async function getWorkPlan(id: string): Promise<WorkPlanDetail> {
  try {
    const res = await api.get<WorkPlanDetail>(`/work-plans/${id}`);
    return res.data;
  } catch {
    return { ...MOCK_DETAIL, id };
  }
}

export async function createWorkPlan(body: Record<string, unknown>): Promise<WorkPlanDetail> {
  const res = await api.post<WorkPlanDetail>('/work-plans', body);
  return res.data;
}

export async function updateWorkPlan(
  id: string,
  body: Record<string, unknown>,
): Promise<WorkPlanRow> {
  const res = await api.patch<WorkPlanRow>(`/work-plans/${id}`, body);
  return res.data;
}

export async function upsertRows(
  id: string,
  rows: Record<string, unknown>[],
): Promise<WorkPlanRowItem[]> {
  const res = await api.put<WorkPlanRowItem[]>(`/work-plans/${id}/rows`, { rows });
  return res.data;
}

export async function updateRowActual(
  planId: string,
  rowId: string,
  body: Record<string, unknown>,
): Promise<WorkPlanRowItem> {
  const res = await api.patch<WorkPlanRowItem>(
    `/work-plans/${planId}/rows/${rowId}/actual`,
    body,
  );
  return res.data;
}

export async function signApproval(
  planId: string,
  body: { approver_role: ApprovalRoleType; approver_name: string; approver_id?: string },
): Promise<WorkPlanApproval> {
  const res = await api.post<WorkPlanApproval>(`/work-plans/${planId}/sign`, body);
  return res.data;
}

export async function deleteWorkPlan(id: string): Promise<void> {
  await api.delete(`/work-plans/${id}`);
}
