'use client';

import { useState } from 'react';
import { WorkPlanApproval, signApproval } from '@/hooks/useWorkPlans';
import { ApprovalRoleType } from '@erp/shared';

const ROLE_LABELS: Record<ApprovalRoleType, string> = {
  preparer: 'Prepared by',
  supervisor: 'Factory Supervisor',
  manager: 'Factory Manager',
  hr: 'HR',
};

const ROLE_ORDER: ApprovalRoleType[] = ['preparer', 'supervisor', 'manager', 'hr'];

interface Props {
  planId: string;
  approvals: WorkPlanApproval[];
  onUpdated: () => void;
}

export function ApprovalFlow({ planId, approvals, onUpdated }: Props) {
  const [signingRole, setSigningRole] = useState<ApprovalRoleType | null>(null);
  const [signerName, setSignerName] = useState('');
  const [saving, setSaving] = useState(false);

  const approvalMap = Object.fromEntries(approvals.map((a) => [a.approver_role, a]));

  async function handleSign(role: ApprovalRoleType) {
    if (!signerName.trim()) return;
    setSaving(true);
    try {
      await signApproval(planId, { approver_role: role, approver_name: signerName });
      setSigningRole(null);
      setSignerName('');
      onUpdated();
    } catch {
      // Mock: ignore
      onUpdated();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-200">
        <p className="text-sm font-semibold text-gray-800">Approval Chain</p>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ROLE_ORDER.map((role) => {
            const approval = approvalMap[role];
            const isSigned = approval?.status === 'signed';

            return (
              <div
                key={role}
                className={`rounded-lg border p-4 ${isSigned ? 'border-green-200 bg-green-50' : 'border-dashed border-gray-300 bg-gray-50'}`}
              >
                <span
                  className={`mb-2 inline-block rounded px-2 py-0.5 text-xs font-medium ${
                    isSigned ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {isSigned ? 'Signed' : 'Pending'}
                </span>
                <p className="text-sm font-semibold text-gray-800 mt-1">
                  {approval?.approver_name ?? '—'}
                </p>
                <p className="text-xs text-gray-500">{ROLE_LABELS[role]}</p>
                {isSigned && approval?.signed_at && (
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(approval.signed_at).toLocaleDateString('en-GB')}
                  </p>
                )}

                {!isSigned && signingRole !== role && (
                  <button
                    onClick={() => { setSigningRole(role); setSignerName(''); }}
                    className="mt-2 text-xs text-violet-600 hover:text-violet-800 font-medium"
                  >
                    Sign now
                  </button>
                )}

                {signingRole === role && (
                  <div className="mt-2 space-y-1">
                    <input
                      className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                      placeholder="Your name"
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      autoFocus
                    />
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleSign(role)}
                        disabled={saving || !signerName.trim()}
                        className="rounded bg-violet-600 px-2 py-0.5 text-xs text-white hover:bg-violet-700 disabled:opacity-50"
                      >
                        {saving ? '...' : 'Sign'}
                      </button>
                      <button
                        onClick={() => setSigningRole(null)}
                        className="rounded border border-gray-300 px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
