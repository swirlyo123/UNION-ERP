'use client';

import { useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { getUser } from '@/lib/auth';
import { UserRole, LanguagePref } from '@erp/shared';
import { Button } from '@/components/ui/Button';

const DEV_USER = { id: 'dev', name: 'Admin', phone: '+97300000000', role: UserRole.Admin, language_pref: LanguagePref.En };

const MODULE_ICONS: Record<string, string> = {
  tasks: '✅',
  crm: '👥',
  quotes: '📋',
  inventory: '📦',
  jobs: '🔧',
  workforce: '👷',
  installation: '🏗️',
  billing: '💰',
  documents: '📄',
  reports: '📊',
  settings: '⚙️',
};

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const user = getUser() ?? DEV_USER;

  const modules = Object.keys(MODULE_ICONS) as Array<keyof typeof MODULE_ICONS>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">{t('title')}</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {t('welcome', { name: user.name })}
            </span>
            <Button variant="secondary" onClick={() => router.push(`/${locale}/login`)}>
              {tNav('logout')}
            </Button>
          </div>
        </div>
      </header>

      {/* Module grid */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {modules.map((mod) => (
            <button
              key={mod}
              className="flex flex-col items-center gap-2 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:ring-brand-500 hover:shadow-md transition-all"
              onClick={() => router.push(`/${locale}/${mod}`)}
            >
              <span className="text-3xl" role="img" aria-hidden="true">
                {MODULE_ICONS[mod]}
              </span>
              <span className="text-sm font-medium text-gray-700 text-center">
                {t(`modules.${mod}`)}
              </span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
