'use client';

import { WorkPlanStatusType, EodRowStatusType } from '@erp/shared';

const PLAN_STATUS_STYLES: Record<WorkPlanStatusType, string> = {
  draft: 'bg-gray-100 text-gray-700',
  submitted: 'bg-blue-100 text-blue-700',
  approved: 'bg-green-100 text-green-700',
};

const PLAN_STATUS_LABELS: Record<WorkPlanStatusType, string> = {
  draft: 'Draft',
  submitted: 'Submitted',
  approved: 'Approved',
};

const EOD_STATUS_STYLES: Record<EodRowStatusType, string> = {
  done: 'bg-green-100 text-green-700',
  partial: 'bg-amber-100 text-amber-700',
  not_done: 'bg-red-100 text-red-700',
};

const EOD_STATUS_LABELS: Record<EodRowStatusType, string> = {
  done: 'Done',
  partial: 'Partial',
  not_done: 'Not Done',
};

export function WorkPlanStatusBadge({ status }: { status: WorkPlanStatusType }) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${PLAN_STATUS_STYLES[status]}`}
    >
      {PLAN_STATUS_LABELS[status]}
    </span>
  );
}

export function EodStatusBadge({ status }: { status: EodRowStatusType | null }) {
  if (!status) return <span className="text-gray-400 text-xs">—</span>;
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${EOD_STATUS_STYLES[status]}`}
    >
      {EOD_STATUS_LABELS[status]}
    </span>
  );
}
