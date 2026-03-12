'use client';

import { useState } from 'react';
import api from '@/lib/api';
import { setToken, setUser, AuthUser } from '@/lib/auth';

interface SendOtpResult {
  success: boolean;
  error?: string;
}

interface VerifyOtpResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

export function useAuth() {
  const [loading, setLoading] = useState(false);

  async function sendOtp(phone: string): Promise<SendOtpResult> {
    setLoading(true);
    try {
      await api.post('/auth/otp/send', { phone });
      return { success: true };
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ??
        'Failed to send OTP';
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(phone: string, otp: string): Promise<VerifyOtpResult> {
    setLoading(true);
    try {
      const res = await api.post<{ accessToken: string; user: AuthUser }>('/auth/otp/verify', {
        phone,
        otp,
      });
      setToken(res.data.accessToken);
      setUser(res.data.user);
      return { success: true, user: res.data.user };
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ??
        'Invalid OTP';
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  }

  return { sendOtp, verifyOtp, loading };
}
