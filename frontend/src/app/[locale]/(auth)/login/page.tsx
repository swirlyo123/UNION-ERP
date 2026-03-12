'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';

type Step = 'phone' | 'otp';

export default function LoginPage() {
  const t = useTranslations('login');
  const locale = useLocale();
  const router = useRouter();
  const { sendOtp, verifyOtp, loading } = useAuth();

  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  async function handleSendOtp(e: FormEvent) {
    e.preventDefault();
    setError('');
    const result = await sendOtp(phone);
    if (result.success) {
      setStep('otp');
    } else {
      setError(result.error ?? t('error'));
    }
  }

  async function handleVerifyOtp(e: FormEvent) {
    e.preventDefault();
    setError('');
    const result = await verifyOtp(phone, otp);
    if (result.success) {
      router.push(`/${locale}/dashboard`);
    } else {
      setError(result.error ?? t('invalidOtp'));
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
          <p className="mt-1 text-sm text-gray-500">{t('subtitle')}</p>
        </div>

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <Input
              label={t('phoneLabel')}
              type="tel"
              placeholder={t('phonePlaceholder')}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              autoFocus
              dir="ltr"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" loading={loading} className="w-full">
              {t('sendOtp')}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <p className="text-sm text-gray-600">{t('otpSent', { phone })}</p>
            <Input
              label={t('otpLabel')}
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder={t('otpPlaceholder')}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              required
              autoFocus
              dir="ltr"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" loading={loading} className="w-full">
              {t('verifyOtp')}
            </Button>
            <button
              type="button"
              onClick={() => { setStep('phone'); setOtp(''); setError(''); }}
              className="mt-1 w-full text-center text-sm text-gray-500 hover:text-gray-700"
            >
              {t('backToPhone')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
