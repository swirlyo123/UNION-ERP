'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getUser } from '@/lib/auth';
import { useItems } from '@/hooks/useItems';
import { useTemplates } from '@/hooks/useTemplates';
import { useMaterials } from '@/hooks/useMaterials';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

const DEV_USER = { id: 'dev', name: 'Admin', phone: '+97300000000', role: 'admin' as const, language_pref: 'en' as const };

function bhd(fils: number) {
  return `BHD ${(fils / 1000).toFixed(3)}`;
}

export default function DashboardPage() {
  const { locale } = useParams<{ locale: string }>();
  const user = getUser() ?? DEV_USER;
  const { items } = useItems();
  const { templates } = useTemplates();
  const { materials } = useMaterials();

  const [projects, setProjects] = useState<{ id: string; client_name: string; project_name: string; created_at: string }[]>([]);

  useEffect(() => {
    api.get<{ data: { id: string; client_name: string; project_name: string; created_at: string }[] }>('/projects')
      .then((res) => setProjects(res.data.data.slice(0, 5)))
      .catch(() => {});
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="px-8 py-8 max-w-6xl">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          {greeting}, {user.name.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-gray-400 mt-1">Here&apos;s what&apos;s happening at UWA today.</p>
      </div>

      {/* Stat pills */}
      <div className="flex items-center gap-3 mb-8 flex-wrap">
        <Link href={`/${locale}/materials`} className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all">
          <span className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-sm">🔩</span>
          <div>
            <p className="text-lg font-bold text-gray-900 leading-none">{materials.length}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Materials</p>
          </div>
        </Link>
        <Link href={`/${locale}/templates`} className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all">
          <span className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center text-sm">🪟</span>
          <div>
            <p className="text-lg font-bold text-gray-900 leading-none">{templates.length}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Templates</p>
          </div>
        </Link>
        <Link href={`/${locale}/items`} className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all">
          <span className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-sm">🧱</span>
          <div>
            <p className="text-lg font-bold text-gray-900 leading-none">{items.length}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Items</p>
          </div>
        </Link>
        <Link href={`/${locale}/projects`} className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all">
          <span className="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center text-sm">📋</span>
          <div>
            <p className="text-lg font-bold text-gray-900 leading-none">{projects.length}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Projects</p>
          </div>
        </Link>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <Link
          href={`/${locale}/projects/new`}
          className="group relative bg-indigo-600 rounded-2xl p-5 text-white hover:bg-indigo-700 transition-all shadow-sm hover:shadow-md"
        >
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center mb-3">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <p className="text-sm font-semibold">New Project Quote</p>
          <p className="text-xs text-indigo-200 mt-0.5">Build a quotation from templates</p>
        </Link>

        <Link
          href={`/${locale}/items`}
          className="group bg-white rounded-2xl p-5 border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all shadow-sm"
        >
          <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-indigo-50 transition-colors">
            <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-gray-800">Build Item</p>
          <p className="text-xs text-gray-400 mt-0.5">Assemble from materials</p>
        </Link>

        <Link
          href={`/${locale}/tasks`}
          className="group bg-white rounded-2xl p-5 border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all shadow-sm"
        >
          <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-indigo-50 transition-colors">
            <svg className="w-5 h-5 text-gray-500 group-hover:text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-gray-800">Manage Tasks</p>
          <p className="text-xs text-gray-400 mt-0.5">View and assign team tasks</p>
        </Link>
      </div>

      {/* Two columns: recent projects + recent items */}
      <div className="grid grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <p className="text-sm font-semibold text-gray-800">Recent Projects</p>
            <Link href={`/${locale}/projects`} className="text-xs text-indigo-600 hover:underline">
              View all
            </Link>
          </div>
          {projects.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-sm text-gray-400">No projects yet</p>
              <Link href={`/${locale}/projects/new`} className="text-xs text-indigo-600 hover:underline mt-1 block">
                Create your first quote →
              </Link>
            </div>
          ) : (
            <ul>
              {projects.map((p, i) => (
                <li key={p.id}>
                  <Link
                    href={`/${locale}/projects/${p.id}`}
                    className={`flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors ${
                      i !== projects.length - 1 ? 'border-b border-gray-50' : ''
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-800">{p.project_name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{p.client_name}</p>
                    </div>
                    <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Items */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <p className="text-sm font-semibold text-gray-800">Item Library</p>
            <Link href={`/${locale}/items`} className="text-xs text-indigo-600 hover:underline">
              Manage
            </Link>
          </div>
          {items.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-sm text-gray-400">No items in library</p>
              <Link href={`/${locale}/items`} className="text-xs text-indigo-600 hover:underline mt-1 block">
                Build your first item →
              </Link>
            </div>
          ) : (
            <ul>
              {items.slice(0, 5).map((item, i) => {
                const hasWarning = item.materials.some((m) => m.unit_rate_fils === 0);
                return (
                  <li key={item.id}>
                    <Link
                      href={`/${locale}/items`}
                      className={`flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors ${
                        i !== Math.min(items.length, 5) - 1 ? 'border-b border-gray-50' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-sm shrink-0">
                          🧱
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800 flex items-center gap-1.5">
                            {item.name}
                            {hasWarning && (
                              <span className="text-[9px] font-bold px-1 py-0.5 bg-red-100 text-red-500 rounded">⚠</span>
                            )}
                          </p>
                          <p className="text-xs text-gray-400">{item.materials.length} materials</p>
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-indigo-600">{bhd(item.total_cost_fils)}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
