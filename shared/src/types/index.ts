export enum UserRole {
  Admin = 'admin',
  Manager = 'manager',
  Worker = 'worker',
  Accountant = 'accountant',
}

export enum LanguagePref {
  En = 'en',
  Ar = 'ar',
}

export enum CustomerType {
  Contractor = 'contractor',
  WalkIn = 'walk_in',
  Architect = 'architect',
  Corporate = 'corporate',
}

export enum QuoteStatus {
  Draft = 'draft',
  Sent = 'sent',
  Viewed = 'viewed',
  Approved = 'approved',
  Rejected = 'rejected',
  Expired = 'expired',
}

export enum JobStatus {
  Cutting = 'cutting',
  Assembly = 'assembly',
  Polish = 'polish',
  QA = 'qa',
  Dispatch = 'dispatch',
  Installed = 'installed',
}

export enum JobStage {
  Cutting = 'cutting',
  Assembly = 'assembly',
  Polish = 'polish',
  QA = 'qa',
  Dispatch = 'dispatch',
}

export enum StageStatus {
  Pending = 'pending',
  InProgress = 'in_progress',
  Complete = 'complete',
}

export enum MaterialCategory {
  Aluminium = 'aluminium',
  Wood = 'wood',
  Accessory = 'accessory',
  Glass = 'glass',
}

export enum MovementType {
  In = 'in',
  Out = 'out',
  Adjustment = 'adjustment',
  Waste = 'waste',
}

export enum WageType {
  Daily = 'daily',
  Project = 'project',
}

export enum AttendanceMethod {
  FaceScan = 'face_scan',
  QRCode = 'qr_code',
}

export enum InvoiceType {
  Advance = 'advance',
  Mid = 'mid',
  Completion = 'completion',
}

export enum InvoiceStatus {
  Pending = 'pending',
  Paid = 'paid',
  Overdue = 'overdue',
  Cancelled = 'cancelled',
}

// --- DTO types ---

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  role: UserRole;
  language_pref: LanguagePref;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  type: CustomerType;
  rating: number | null;
  notes: string | null;
  portal_access: boolean;
  created_at: string;
  updated_at: string;
}
