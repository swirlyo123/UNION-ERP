'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUser, AuthUser } from '@/lib/auth';

const PAGE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  projects: 'Projects',
  items: 'Item Library',
  materials: 'Materials',
  templates: 'Templates',
  tasks: 'Tasks',
  'work-plans': 'Work Plans',
};

export function TopBar() {
  const { locale } = useParams<{ locale: string }>();
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const segment = pathname.replace(`/${locale}/`, '').split('/')[0];
  const title = PAGE_TITLES[segment] ?? '';

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white border-b border-gray-100">
      <p className="text-sm font-semibold text-gray-900">{title}</p>

      <div className="flex items-center gap-2">
        <Link
          href={`/${locale}/projects/new`}
          className="h-8 px-3 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors inline-flex items-center gap-1.5"
        >
          <span className="text-indigo-300">+</span> New Project
        </Link>
        {user && (
          <div className="ml-2 w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
    </header>
  );
}
