import { TaskRow } from '@/hooks/useTasks';

function fmt(dateStr: string | null): string {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function statusLabel(s: string): string {
  const map: Record<string, string> = {
    pending: 'Pending',
    in_progress: 'In Progress',
    done: 'Done',
    overdue: 'Overdue',
  };
  return map[s] ?? s;
}

function priorityLabel(p: string): string {
  const map: Record<string, string> = {
    urgent: 'Urgent',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  };
  return map[p] ?? p;
}

export async function exportTasksToXlsx(tasks: TaskRow[]): Promise<void> {
  // Dynamically import xlsx so it doesn't bloat the initial bundle
  const XLSX = await import('xlsx');

  const today = new Date().toISOString().slice(0, 10);
  const filename = `Pending-Points-${today}.xlsx`;

  const headers = [
    'SI No',
    'Project / Division',
    'Start Date',
    'Task Description',
    'Purpose',
    'Assigned By',
    'Status',
    'Priority',
    'End Date',
    'Remarks',
  ];

  const rows = tasks.map((t, i) => [
    i + 1,
    t.project_division ?? '',
    fmt(t.start_date),
    t.title,
    t.purpose ?? '',
    t.assigned_by_name ?? '',
    statusLabel(t.status),
    priorityLabel(t.priority),
    fmt(t.due_date),
    t.remarks ?? '',
  ]);

  const wsData = [headers, ...rows];
  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // Style header row — purple background (#7C3AED) with white text
  // Note: xlsx community edition supports limited styling via !cols, !rows
  // Full styling requires xlsx-style or sheetjs pro; we use column widths here
  const colWidths = [
    { wch: 6 },   // SI No
    { wch: 22 },  // Project
    { wch: 12 },  // Start Date
    { wch: 35 },  // Description
    { wch: 25 },  // Purpose
    { wch: 18 },  // Assigned By
    { wch: 12 },  // Status
    { wch: 10 },  // Priority
    { wch: 12 },  // End Date
    { wch: 30 },  // Remarks
  ];
  ws['!cols'] = colWidths;

  // Apply purple fill to header cells (A1:J1) using cell styles
  const headerRange = XLSX.utils.decode_range('A1:J1');
  for (let c = headerRange.s.c; c <= headerRange.e.c; c++) {
    const cellAddr = XLSX.utils.encode_cell({ r: 0, c });
    if (!ws[cellAddr]) continue;
    (ws[cellAddr] as Record<string, unknown>).s = {
      fill: { patternType: 'solid', fgColor: { rgb: '7C3AED' } },
      font: { bold: true, color: { rgb: 'FFFFFF' }, sz: 11 },
      alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
      border: {
        bottom: { style: 'thin', color: { rgb: 'FFFFFF' } },
      },
    };
  }

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Pending Points');
  XLSX.writeFile(wb, filename);
}
