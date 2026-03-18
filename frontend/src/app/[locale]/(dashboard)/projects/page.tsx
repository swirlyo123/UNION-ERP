'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useProjects } from '@/hooks/useProjects';

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const d = Math.floor(diff / 86400000);
  if (d === 0) return 'Today';
  if (d === 1) return 'Yesterday';
  if (d < 30) return `${d}d ago`;
  return new Date(iso).toLocaleDateString('en-BH', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function ProjectsPage() {
  const { locale } = useParams<{ locale: string }>();
  const { projects, loading } = useProjects();
  const [search, setSearch] = useState('');

  const filtered = projects.filter((p) => {
    const q = search.toLowerCase();
    return !q || p.client_name.toLowerCase().includes(q) || p.project_name.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-full">
      <div className="px-8 py-5 border-b border-gray-100 bg-white flex items-center gap-3">
        <input
          type="text"
          placeholder="Search client or project..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-8 w-64 px-3 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <span className="text-xs text-gray-400 ml-2">{filtered.length} projects</span>
        <Link
          href={`/${locale}/projects/new`}
          className="ml-auto h-8 px-4 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors inline-flex items-center gap-1.5"
        >
          <span className="text-indigo-300">+</span> New Project
        </Link>
      </div>

      <div className="px-8 py-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-24 gap-4 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl">📋</div>
            <p className="text-sm font-medium text-gray-600">No projects yet</p>
            <p className="text-xs text-gray-400">Create your first project to start building quotations</p>
            <Link
              href={`/${locale}/projects/new`}
              className="mt-2 h-9 px-5 text-xs font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors inline-flex items-center"
            >
              Create First Project
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-3 font-semibold text-gray-500">Project</th>
                  <th className="text-left px-5 py-3 font-semibold text-gray-500">Client</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-500 w-28">Quotes</th>
                  <th className="text-right px-5 py-3 font-semibold text-gray-500 w-32">Created</th>
                  <th className="px-5 py-3 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr
                    key={p.id}
                    className={`border-b border-gray-50 last:border-0 hover:bg-indigo-50/30 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/${locale}/projects/${p.id}`}
                        className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
                      >
                        {p.project_name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">{p.client_name}</td>
                    <td className="px-5 py-3.5 text-center">
                      {p.quote_count > 0 ? (
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-bold">
                          {p.quote_count}
                        </span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right text-gray-400">{timeAgo(p.created_at)}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/${locale}/projects/${p.id}`}
                        className="text-gray-300 hover:text-indigo-500 transition-colors"
                      >
                        <svg className="w-4 h-4 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
