'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useCreateProject } from '@/hooks/useProjects';

export default function NewProjectPage() {
  const { locale } = useParams<{ locale: string }>();
  const router = useRouter();
  const { create, loading, error } = useCreateProject();

  const [clientName, setClientName] = useState('');
  const [projectName, setProjectName] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !projectName.trim()) return;
    const project = await create({ client_name: clientName.trim(), project_name: projectName.trim() });
    if (project) {
      router.push(`/${locale}/projects/${project.id}`);
    }
  };

  return (
    <div className="min-h-full flex items-start justify-center px-8 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-gray-900">New Project</h1>
          <p className="text-sm text-gray-400 mt-1">Create a project container — then add quotations inside it.</p>
        </div>

        <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Client Name</label>
            <input
              type="text"
              placeholder="e.g. Al Noor Contracting"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Project Name</label>
            <input
              type="text"
              placeholder="e.g. Villa B-4190 — Khadr Gardens"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full h-10 px-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {error && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !clientName.trim() || !projectName.trim()}
            className="w-full h-10 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Creating…' : 'Create Project →'}
          </button>
        </form>
      </div>
    </div>
  );
}
