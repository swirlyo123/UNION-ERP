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
  Consumable = 'consumable',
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

export enum WorkPlanStatus {
  Draft = 'draft',
  Submitted = 'submitted',
  Approved = 'approved',
}

export enum EodRowStatus {
  Done = 'done',
  Partial = 'partial',
  NotDone = 'not_done',
}

export enum ApprovalRole {
  Preparer = 'preparer',
  Supervisor = 'supervisor',
  Manager = 'manager',
  Hr = 'hr',
}

export enum ApprovalStatus {
  Pending = 'pending',
  Signed = 'signed',
}

// --- Inventory / BOM enums ---

export enum MaterialUnit {
  M = 'm',
  Pcs = 'pcs',
  M2 = 'm2',
  Kg = 'kg',
  Ltr = 'ltr',
  Set = 'set',
  Bar = 'bar',
  Pair = 'pair',
  Mtr = 'mtr',
  Nos = 'nos',
  Roll = 'roll',
}

export enum StockMovementType {
  In = 'in',
  Out = 'out',
  Adjustment = 'adjustment',
  Waste = 'waste',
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

export interface Material {
  id: string;
  code: string;
  name: string;
  category: MaterialCategory;
  unit: MaterialUnit;
  /** Rate in fils (BHD × 1000). e.g. BHD 1.500 = 1500 */
  rate_fils: number;
  stock_qty: number;
  bar_length_m: number | null;
  weight_gm: number | null;
  notes: string | null;
  /** OK | CHECK_RATE | SUSPECT | VARIANCE — flags uncertain rates */
  rate_source_flag: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface StockMovement {
  id: string;
  material_id: string;
  movement_type: StockMovementType;
  qty_change: number;
  qty_before: number;
  qty_after: number;
  reason: string;
  reference_id: string | null;
  created_by: string;
  created_at: string;
}

export interface BomTemplate {
  id: string;
  villa_type: string;
  material_id: string;
  qty_per_villa: number;
  // Joined from materials
  material_code?: string;
  material_name?: string;
  material_category?: MaterialCategory;
  material_unit?: MaterialUnit;
  material_rate_fils?: number;
  created_at: string;
  updated_at: string;
}

export interface BomLineItem {
  material_id: string;
  material_code: string;
  material_name: string;
  category: MaterialCategory;
  unit: MaterialUnit;
  qty_per_villa: number;
  total_qty: number;
  stock_qty: number;
  /** Positive value = deficit. Zero = sufficient stock. */
  shortage: number;
  rate_fils: number;
  total_cost_fils: number;
}

export interface BomCalculationResult {
  villa_type: string;
  villa_quantity: number;
  items: BomLineItem[];
  total_cost_fils: number;
  has_shortage: boolean;
}

export interface ComponentBomLine {
  material_code: string;
  role: string;
  confidence: string;
  required_units: number;
}

export interface ComponentBomResult {
  component_code: string;
  quantity: number;
  materials: ComponentBomLine[];
}

// ---------------------------------------------------------------------------
// Templates & Custom Items
// ---------------------------------------------------------------------------

export interface Template {
  id: string;
  code: string;
  name: string;
  parent_code: string | null;
  design_type: 'fixed' | 'sliding' | 'louver' | 'door';
  panel_count: number;
  default_width_mm: number;
  default_height_mm: number;
  system: string | null;
  layout_json: Record<string, unknown> | null;
  is_base: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CustomItem {
  id: string;
  name: string;
  description: string | null;
  rate_fils: number;
  unit: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LibraryItemMaterial {
  id: string;
  item_id: string;
  material_code: string;
  material_name: string | null;
  quantity: number;
  unit_rate_fils: number;
  total_cost_fils: number;
}

export interface LibraryItem {
  id: string;
  name: string;
  category: string;
  base_template_code: string | null;
  total_cost_fils: number;
  materials: LibraryItemMaterial[];
  created_at: string;
  updated_at: string;
}

export interface QuotationItem {
  id: string;
  project_id: string;
  item_type: 'template' | 'custom' | 'saved_item';
  template_id: string | null;
  template?: Template;
  width_mm: number | null;
  height_mm: number | null;
  custom_item_id: string | null;
  custom_name: string | null;
  custom_rate_fils: number | null;
  saved_item_id: string | null;
  saved_item?: LibraryItem;
  quantity: number;
  sort_order: number;
  created_at: string;
}

// ---------------------------------------------------------------------------
// Projects & Quotation
// ---------------------------------------------------------------------------

export interface ProjectComponent {
  id: string;
  project_id: string;
  component_code: string;
  quantity: number;
}

export interface Project {
  id: string;
  client_name: string;
  project_name: string;
  components: ProjectComponent[];
  quote_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Quotation {
  id: string;
  project_id: string;
  name: string;
  total_cost_fils: number;
  status: 'draft' | 'sent' | 'approved';
  item_count: number;
  created_at: string;
  updated_at: string;
}

export interface QuoteMaterialLine {
  material_code: string;
  material_name: string | null;
  material_unit: string | null;
  role: string;
  confidence: string;
  rate_fils: number;
  rate_source_flag: string | null;
  /** Units required for this component instance × quantity */
  required_units: number;
  line_cost_fils: number;
}

export interface QuoteComponentBreakdown {
  component_code: string;
  quantity: number;
  component_cost_fils: number;
  materials: QuoteMaterialLine[];
}

export interface QuoteMaterialSummary {
  material_code: string;
  material_name: string | null;
  material_unit: string | null;
  total_required_units: number;
  rate_fils: number;
  rate_source_flag: string | null;
  total_cost_fils: number;
}

export interface QuoteResult {
  project_id: string;
  client_name: string;
  project_name: string;
  total_cost_fils: number;
  /** BHD display: total_cost_fils / 1000 */
  total_cost_bhd: number;
  breakdown_by_component: QuoteComponentBreakdown[];
  breakdown_by_material: QuoteMaterialSummary[];
  has_flagged_rates: boolean;
  flagged_codes: string[];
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
