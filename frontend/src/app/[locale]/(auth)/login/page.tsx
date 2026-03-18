'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

const DEV_PHONE = '+97300000000';

export default function LoginPage() {
  const locale = useLocale();
  const router = useRouter();
  const { login, loading } = useAuth();
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');
    const result = await login(DEV_PHONE);
    if (result.success) {
      router.push(`/${locale}/dashboard`);
    } else {
      setError(result.error ?? 'Login failed');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">AluminiumWood ERP</h1>
        <p className="text-sm text-gray-500 mb-8">Union World Aluminium</p>
        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
        <Button loading={loading} className="w-full" onClick={handleLogin}>
          Sign In
        </Button>
      </div>
    </div>
  );
}
