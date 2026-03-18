'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import { Material, MaterialCategory, MaterialUnit } from '@erp/shared';

export function useMaterials() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMaterials = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<{ data: Material[] }>('/materials?limit=200&is_active=true');
      setMaterials(res.data.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMaterials(); }, [fetchMaterials]);

  async function createMaterial(data: {
    code: string;
    name: string;
    category: MaterialCategory;
    unit: MaterialUnit;
    rate_fils: number;
  }): Promise<Material | null> {
    try {
      const res = await api.post<{ data: Material }>('/materials', data);
      await fetchMaterials();
      return res.data.data;
    } catch {
      return null;
    }
  }

  return { materials, loading, refetch: fetchMaterials, createMaterial };
}
