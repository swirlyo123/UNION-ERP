'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { LibraryItem, CreateItemInput } from '@erp/shared';

export function useItems() {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<{ data: LibraryItem[] }>('/items');
      setItems(res.data.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  return { items, loading, refetch: fetchItems };
}

export function useItemBuilder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function createItem(data: CreateItemInput): Promise<LibraryItem | null> {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post<{ data: LibraryItem }>('/items', data);
      return res.data.data;
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Failed to create item',
      );
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function addMaterial(
    itemId: string,
    data: { material_code: string; quantity: number; override_rate_fils?: number },
  ): Promise<LibraryItem | null> {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post<{ data: LibraryItem }>(`/items/${itemId}/materials`, data);
      return res.data.data;
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Failed to add material',
      );
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function removeMaterial(itemId: string, materialCode: string): Promise<LibraryItem | null> {
    setLoading(true);
    setError(null);
    try {
      const res = await api.delete<{ data: LibraryItem }>(`/items/${itemId}/materials/${materialCode}`);
      return res.data.data;
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Failed to remove material',
      );
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function deleteItem(itemId: string): Promise<boolean> {
    setLoading(true);
    setError(null);
    try {
      await api.delete(`/items/${itemId}`);
      return true;
    } catch {
      setError('Failed to delete item');
      return false;
    } finally {
      setLoading(false);
    }
  }

  return { createItem, addMaterial, removeMaterial, deleteItem, loading, error };
}
