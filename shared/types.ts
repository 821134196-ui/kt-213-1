export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type UserRole = 'customer' | 'tailor' | 'factory' | 'admin';

export interface User {
  id: string;
  phone: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export type MeasurementMethod = 'in_store' | 'home_visit' | 'self_guide';
export type StyleType = 'suit' | 'shirt';

export type WorkOrderStatus =
  | 'pending'
  | 'cutting'
  | 'sewing'
  | 'fitting_pending'
  | 'fitting_in_progress'
  | 'ironing'
  | 'qc'
  | 'completed'
  | 'shipped'
  | 'delivered'
  | 'aftersale'
  | 'closed';

export type WorkOrderPriority = 'normal' | 'urgent' | 'overdue';

export interface StyleConfig {
  collarType: string;
  sleeveType: string;
  placketType: string;
  pocketType: string;
  buttonType: string;
  liningType?: string;
  vestType?: string;
  pantType?: string;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
}

export interface MeasurementData {
  neckCircumference: number;
  shoulderWidth: number;
  chestCircumference: number;
  bellyCircumference: number;
  waistCircumference: number;
  backLength: number;
  frontLength: number;
  armLength: number;
  upperArmCircumference: number;
  wristCircumference: number;
  bicepsCircumference: number;
  elbowCircumference: number;
  shoulderSlope: number;
  acrossBack: number;
  acrossFront: number;
  armholeDepth: number;
  armholeCircumference: number;
  collarStandHeight: number;
  collarSpread: number;
  hipCircumference: number;
  thighCircumference: number;
  kneeCircumference: number;
  calfCircumference: number;
  ankleCircumference: number;
  outseamLength: number;
  inseamLength: number;
  riseLength: number;
  shirtLength?: number;
  cuffCircumference?: number;
  jacketLength?: number;
  lapelWidth?: number;
  ventStyle?: string;
  shoulderType: 'normal' | 'sloping' | 'square' | 'forward';
  chestType: 'normal' | 'prominent' | 'flat';
  backType: 'normal' | 'hunched' | 'flat';
  bellyType: 'normal' | 'prominent' | 'flat';
  postureType: 'normal' | 'forward' | 'backward';
}

export interface GradingRule {
  dimension: string;
  baseValue: number;
  increments: { sizeDiff: number; increment: number }[];
}

export interface PostureCorrection {
  shoulderAdjust: number;
  chestAdjust: number;
  backAdjust: number;
  bellyAdjust: number;
  description: string;
}

export interface PatternParams {
  backWidth: number;
  frontWidth: number;
  armholeWidth: number;
  neckWidth: number;
  shoulderAngle: number;
  dartSize: number;
  dartPosition: string;
  sideSeamAllowance: number;
  shoulderSeamAllowance: number;
  hemAllowance: number;
  gradingRules: GradingRule[];
  postureCorrection: PostureCorrection;
}

export interface PatternVersion {
  id: string;
  orderId: string;
  measurementId: string;
  version: number;
  params: PatternParams;
  gradingResult: Record<string, number>;
  status: 'draft' | 'approved' | 'rejected';
  approvedBy?: string;
  createdAt: string;
}

export interface WorkOrderEvent {
  station: string;
  status: 'started' | 'completed' | 'failed';
  operator: string;
  timestamp: string;
  notes?: string;
}

export interface QCResult {
  passed: boolean;
  items: { name: string; passed: boolean; note?: string }[];
  inspector: string;
  timestamp: string;
}

export interface FittingResult {
  passed: boolean;
  modifications: { area: string; description: string }[];
  tailorId: string;
  timestamp: string;
}

export interface FabricColorSwatch {
  name: string;
  hex: string;
}

export interface Fabric {
  id: string;
  name: string;
  code: string;
  composition: string;
  season: string[];
  weight: number;
  width: number;
  pricePerMeter: number;
  stockMeter: number;
  colorSwatches: FabricColorSwatch[];
  thumbnail: string;
  inStock: boolean;
  description: string;
  suitableStyles: string[];
  careInstructions: string[];
  physicalParams: {
    shrinkage: number;
    pilling: string;
    breathability: string;
  };
}

export interface DeliveryInfo {
  id: string;
  orderId: string;
  carrier: string;
  trackingNo: string;
  shippedAt: string;
  deliveredAt?: string;
  status: 'preparing' | 'shipped' | 'delivered';
}

export interface AftersaleRecord {
  id: string;
  orderId: string;
  type: 'alteration' | 'repair' | 'remake';
  description: string;
  photos: string[];
  status: 'pending' | 'in_progress' | 'completed' | 'rejected';
  timeline: { event: string; timestamp: string; operator: string }[];
  createdAt: string;
}

export interface FittingAppointment {
  id: string;
  workorderId: string;
  customerId: string;
  appointmentTime: string;
  passed?: boolean;
  modifications?: { area: string; description: string }[];
  tailorId?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNo: string;
  customerId: string;
  customerName: string;
  styleType: StyleType;
  styleConfig: StyleConfig;
  fabricId: string;
  fabricName: string;
  measurementMethod: MeasurementMethod;
  status: string;
  totalAmount: number;
  paymentNo?: string;
  paidAt?: string;
  measurementAppointment?: string;
  shippingAddress: ShippingAddress;
  workOrderId?: string;
  measurementId?: string;
  patternId?: string;
  createdAt: string;
}

export interface WorkOrder {
  id: string;
  orderId: string;
  orderNo: string;
  patternId: string;
  measurementId: string;
  customerId: string;
  customerName: string;
  styleType: StyleType;
  styleConfig: StyleConfig;
  fabricName: string;
  status: WorkOrderStatus;
  currentStation: string;
  priority: WorkOrderPriority;
  dueDate: string;
  timeline: WorkOrderEvent[];
  qcResults: QCResult[];
  fittingResult?: FittingResult;
  createdAt: string;
}
