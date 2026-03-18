'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Template } from '@erp/shared';

export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ data: Template[] }>('/templates')
      .then((res) => setTemplates(res.data.data))
      .catch(() => setTemplates([]))
      .finally(() => setLoading(false));
  }, []);

  return { templates, loading };
}
