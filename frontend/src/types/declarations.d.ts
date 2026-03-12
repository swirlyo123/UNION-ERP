// Type declarations for modules that don't ship with @types packages
// xlsx is loaded dynamically in exportTasks.ts via import()
declare module 'xlsx' {
  export interface WorkSheet {
    [key: string]: unknown;
    '!cols'?: Array<{ wch?: number }>;
    '!rows'?: Array<{ hpt?: number }>;
    '!ref'?: string;
  }

  export interface WorkBook {
    Sheets: { [name: string]: WorkSheet };
    SheetNames: string[];
  }

  export interface CellObject {
    v?: unknown;
    t?: string;
    s?: unknown;
  }

  export function utils_aoa_to_sheet_placeholder(data: unknown[][]): WorkSheet;

  export const utils: {
    aoa_to_sheet(data: unknown[][]): WorkSheet;
    book_new(): WorkBook;
    book_append_sheet(wb: WorkBook, ws: WorkSheet, name: string): void;
    decode_range(range: string): { s: { r: number; c: number }; e: { r: number; c: number } };
    encode_cell(cell: { r: number; c: number }): string;
  };

  export function writeFile(wb: WorkBook, filename: string): void;
}
