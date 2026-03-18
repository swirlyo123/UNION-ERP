'use client';

import { useState } from 'react';
import api from '@/lib/api';
import { setToken, setUser, AuthUser } from '@/lib/auth';

interface LoginResult {
  success: boolean;
  error?: string;
}

export function useAuth() {
  const [loading, setLoading] = useState(false);

  async function login(phone: string): Promise<LoginResult> {
    setLoading(true);
    try {
      const res = await api.post<{ accessToken: string; user: AuthUser }>('/auth/login', { phone });
      setToken(res.data.accessToken);
      setUser(res.data.user);
      return { success: true };
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ??
        'Login failed';
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }

  return { login, loading };
}
