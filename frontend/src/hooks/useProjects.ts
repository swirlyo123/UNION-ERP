'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { QuoteResult, CreateProjectV2Input } from '@erp/shared';

export interface ProjectListItem {
  id: string;
  client_name: string;
  project_name: string;
  quote_count: number;
  created_at: string;
  updated_at: string;
}

export function useProjects() {
  const [projects, setProjects] = useState<ProjectListItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<{ data: ProjectListItem[] }>('/projects');
      setProjects(res.data.data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { projects, loading, refetch: fetch };
}

export function useCreateProject() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (input: Pick<CreateProjectV2Input, 'client_name' | 'project_name'>): Promise<ProjectListItem | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post<{ data: ProjectListItem }>('/projects', input);
      return res.data.data;
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      setError(msg ?? 'Failed to create project');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error };
}

/** Legacy: create project with items (old flow) */
export function useCreateProjectWithQuote() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (input: CreateProjectV2Input): Promise<QuoteResult | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post<{ data: QuoteResult }>('/projects', input);
      return res.data.data;
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      setError(msg ?? 'Failed to create project');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error };
}

export async function fetchProjectQuote(id: string): Promise<QuoteResult> {
  const res = await api.get<{ data: QuoteResult }>(`/projects/${id}/quote`);
  return res.data.data;
}

export async function fetchProjects(): Promise<ProjectListItem[]> {
  const res = await api.get<{ data: ProjectListItem[] }>('/projects');
  return res.data.data;
}
