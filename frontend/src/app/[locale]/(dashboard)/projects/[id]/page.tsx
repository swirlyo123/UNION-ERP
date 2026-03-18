'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useQuotations } from '@/hooks/useQuotations';
import api from '@/lib/api';

interface ProjectHeader {
  id: string;
  client_name: string;
  project_name: string;
  created_at: string;
}

function useProject(id: string) {
  const [project, setProject] = useState<ProjectHeader | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<{ data: ProjectHeader }>(`/projects/${id}`)
      .then((r) => setProject(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  return { project, loading };
}

function formatBHD(fils: number) {
  return `BHD ${(fils / 1000).toFixed(3)}`;
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const d = Math.floor(diff / 86400000);
  if (d === 0) return 'Today';
  if (d === 1) return 'Yesterday';
  if (d < 30) return `${d}d ago`;
  return new Date(iso).toLocaleDateString('en-BH', { day: 'numeric', month: 'short', year: 'numeric' });
}

const STATUS_STYLE: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-500',
  sent: 'bg-blue-50 text-blue-600',
  approved: 'bg-green-50 text-green-600',
};

export default function ProjectDetailPage() {
  const { locale, id } = useParams<{ locale: string; id: string }>();
  const router = useRouter();
  const { project, loading: projLoading } = useProject(id);
  const { quotations, loading, createQuotation, deleteQuotation } = useQuotations(id);

  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim() || `Quote ${quotations.length + 1}`;
    const q = await createQuotation(name);
    if (q) {
      router.push(`/${locale}/projects/${id}/quotes/${q.id}`);
    }
    setCreating(false);
    setNewName('');
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteQuotation(deleteId);
    setDeleteId(null);
  };

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 py-4 border-b border-gray-100 bg-white flex items-center gap-4">
        <Link
          href={`/${locale}/projects`}
          className="text-gray-400 hover:text-gray-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1 min-w-0">
          {projLoading ? (
            <div className="h-4 w-48 bg-gray-100 rounded animate-pulse" />
          ) : project ? (
            <>
              <h1 className="text-sm font-bold text-gray-900 truncate">{project.project_name}</h1>
              <p className="text-xs text-gray-400">{project.client_name}</p>
            </>
          ) : (
            <p className="text-sm text-gray-400">Project not found</p>
          )}
        </div>
        <button
          onClick={() => { setCreating(true); setNewName(''); }}
          className="h-8 px-4 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors inline-flex items-center gap-1.5"
        >
          <span className="text-indigo-300">+</span> New Quotation
        </button>
      </div>

      {/* New quotation inline form */}
      {creating && (
        <div className="px-8 py-4 bg-indigo-50 border-b border-indigo-100">
          <form onSubmit={handleCreate} className="flex items-center gap-3 max-w-md">
            <input
              autoFocus
              type="text"
              placeholder={`Quote ${quotations.length + 1}`}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="flex-1 h-9 px-3 text-sm border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            />
            <button
              type="submit"
              className="h-9 px-4 text-sm font-medium bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Create
            </button>
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="h-9 px-3 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Quotations list */}
      <div className="px-8 py-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : quotations.length === 0 ? (
          <div className="flex flex-col items-center py-24 gap-4 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl">📄</div>
            <p className="text-sm font-medium text-gray-600">No quotations yet</p>
            <p className="text-xs text-gray-400">Create your first quotation to start adding items</p>
            <button
              onClick={() => setCreating(true)}
              className="mt-2 h-9 px-5 text-xs font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Create First Quotation
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-3 font-semibold text-gray-500">Quotation</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-500 w-20">Items</th>
                  <th className="text-right px-5 py-3 font-semibold text-gray-500 w-32">Total</th>
                  <th className="text-center px-5 py-3 font-semibold text-gray-500 w-24">Status</th>
                  <th className="text-right px-5 py-3 font-semibold text-gray-500 w-28">Created</th>
                  <th className="px-5 py-3 w-16"></th>
                </tr>
              </thead>
              <tbody>
                {quotations.map((q, i) => (
                  <tr
                    key={q.id}
                    className={`border-b border-gray-50 last:border-0 hover:bg-indigo-50/30 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/30'}`}
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/${locale}/projects/${id}/quotes/${q.id}`}
                        className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
                      >
                        {q.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      {q.item_count > 0 ? (
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-bold">
                          {q.item_count}
                        </span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium text-gray-700">
                      {q.total_cost_fils > 0 ? formatBHD(q.total_cost_fils) : <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_STYLE[q.status] ?? 'bg-gray-100 text-gray-500'}`}>
                        {q.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-gray-400">{timeAgo(q.created_at)}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/${locale}/projects/${id}/quotes/${q.id}`}
                          className="text-gray-300 hover:text-indigo-500 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                        <button
                          onClick={() => setDeleteId(q.id)}
                          className="text-gray-200 hover:text-red-400 transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-80 mx-4">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Delete Quotation?</h3>
            <p className="text-xs text-gray-500 mb-5">This will permanently delete the quotation and all its items.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 h-9 text-sm text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 h-9 text-sm font-semibold text-white bg-red-500 rounded-xl hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
