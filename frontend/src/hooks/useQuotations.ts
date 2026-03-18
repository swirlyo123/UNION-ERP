'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { QuoteResult, QuotationItemInput } from '@erp/shared';

export interface QuotationSummary {
  id: string;
  project_id: string;
  name: string;
  total_cost_fils: number;
  status: string;
  item_count: number;
  created_at: string;
  updated_at: string;
}

export interface QuotationDetail {
  project: { id: string; client_name: string; project_name: string };
  quotation: QuotationSummary;
  items: unknown[];
  quote: QuoteResult | null;
}

export function useQuotations(projectId: string) {
  const [quotations, setQuotations] = useState<QuotationSummary[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await api.get<{ data: QuotationSummary[] }>(`/projects/${projectId}/quotes`);
      setQuotations(res.data.data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => { fetch(); }, [fetch]);

  const createQuotation = async (name: string): Promise<QuotationSummary | null> => {
    try {
      const res = await api.post<{ data: { quotation: QuotationSummary } }>(
        `/projects/${projectId}/quotes`,
        { name },
      );
      await fetch();
      return res.data.data.quotation;
    } catch {
      return null;
    }
  };

  const deleteQuotation = async (id: string): Promise<void> => {
    await api.delete(`/projects/${projectId}/quotes/${id}`);
    await fetch();
  };

  return { quotations, loading, refetch: fetch, createQuotation, deleteQuotation };
}

export function useQuotationBuilder(projectId: string, quotationId: string) {
  const [detail, setDetail] = useState<QuotationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!projectId || !quotationId) return;
    setLoading(true);
    api.get<{ data: QuotationDetail }>(`/projects/${projectId}/quotes/${quotationId}`)
      .then((res) => setDetail(res.data.data))
      .catch(() => setError('Failed to load quotation'))
      .finally(() => setLoading(false));
  }, [projectId, quotationId]);

  const save = async (items: QuotationItemInput[]): Promise<QuoteResult | null> => {
    setSaving(true);
    setError(null);
    try {
      const res = await api.put<{ data: { quote: QuoteResult | null; quotation: QuotationSummary } }>(
        `/projects/${projectId}/quotes/${quotationId}`,
        { items },
      );
      const updated = res.data.data;
      setDetail((prev) => prev ? { ...prev, quotation: updated.quotation, quote: updated.quote } : prev);
      return updated.quote;
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      setError(msg ?? 'Failed to save');
      return null;
    } finally {
      setSaving(false);
    }
  };

  return { detail, loading, saving, error, save };
}
