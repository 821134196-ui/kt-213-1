import { getDb, generateId } from '../repositories/db.js';
import type {
  Order,
  StyleConfig,
  ShippingAddress,
  PaginatedResponse,
  StyleType,
  MeasurementMethod,
} from '../../shared/types.js';

export type OrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'measuring'
  | 'pattern_making'
  | 'production'
  | 'completed'
  | 'closed';

export interface CreateOrderData {
  customerId: string;
  customerName: string;
  styleType: StyleType;
  styleConfig: StyleConfig;
  fabricId: string;
  fabricName: string;
  measurementMethod: MeasurementMethod;
  shippingAddress: ShippingAddress;
  fabricPricePerMeter?: number;
}

interface GetOrdersParams {
  customerId?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

function generateOrderNo(): string {
  const timestamp = Date.now().toString();
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0');
  return `TLD${timestamp}${random}`;
}

function calculateTotalAmount(
  styleType: StyleType,
  pricePerMeter: number
): number {
  const fabricUsage = styleType === 'suit' ? 3.5 : 2.0;
  const basePrice = styleType === 'suit' ? 500 : 200;
  const fabricCost = fabricUsage * pricePerMeter;
  return Math.round((fabricCost + basePrice) * 100) / 100;
}

function rowToOrder(row: any): Order {
  return {
    id: row.id,
    orderNo: row.order_no,
    customerId: row.customer_id,
    customerName: row.customer_name,
    styleType: row.style_type as StyleType,
    styleConfig: JSON.parse(row.style_config) as StyleConfig,
    fabricId: row.fabric_id,
    fabricName: row.fabric_name,
    measurementMethod: row.measurement_method as MeasurementMethod,
    status: row.status,
    totalAmount: row.total_amount,
    paymentNo: row.payment_no || undefined,
    paidAt: row.paid_at || undefined,
    measurementAppointment: row.measurement_appointment || undefined,
    shippingAddress: JSON.parse(row.shipping_address) as ShippingAddress,
    workOrderId: row.work_order_id || undefined,
    measurementId: row.measurement_id || undefined,
    patternId: row.pattern_id || undefined,
    createdAt: row.created_at,
  };
}

export function createOrder(data: CreateOrderData): Order {
  const db = getDb();

  const orderNo = generateOrderNo();
  const id = generateId('ord');
  const status: OrderStatus = 'pending_payment';

  let totalAmount = data.fabricPricePerMeter
    ? calculateTotalAmount(data.styleType, data.fabricPricePerMeter)
    : 0;

  if (totalAmount === 0) {
    const fabricRow = db
      .prepare('SELECT price_per_meter FROM fabrics WHERE id = ?')
      .get(data.fabricId) as any;
    if (fabricRow) {
      totalAmount = calculateTotalAmount(data.styleType, fabricRow.price_per_meter);
    }
  }

  const styleConfigStr = JSON.stringify(data.styleConfig);
  const shippingAddressStr = JSON.stringify(data.shippingAddress);

  db.prepare(
    `INSERT INTO orders (
      id, order_no, customer_id, customer_name, style_type, style_config,
      fabric_id, fabric_name, measurement_method, status, total_amount,
      shipping_address
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    orderNo,
    data.customerId,
    data.customerName,
    data.styleType,
    styleConfigStr,
    data.fabricId,
    data.fabricName,
    data.measurementMethod,
    status,
    totalAmount,
    shippingAddressStr
  );

  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as any;
  return rowToOrder(row);
}

export function getOrders(params: GetOrdersParams): PaginatedResponse<Order> {
  const { customerId, status, page = 1, pageSize = 10 } = params;
  const db = getDb();

  const conditions: string[] = [];
  const values: any[] = [];

  if (customerId) {
    conditions.push('customer_id = ?');
    values.push(customerId);
  }
  if (status) {
    conditions.push('status = ?');
    values.push(status);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countRow = db
    .prepare(`SELECT COUNT(*) as count FROM orders ${whereClause}`)
    .get(...values) as any;
  const total = countRow.count;

  const offset = (page - 1) * pageSize;
  const rows = db
    .prepare(
      `SELECT * FROM orders ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`
    )
    .all(...values, pageSize, offset) as any[];

  const items = rows.map(rowToOrder);

  return {
    items,
    total,
    page,
    pageSize,
  };
}

export function getOrder(id: string): Order | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as any;
  if (!row) return null;
  return rowToOrder(row);
}

export function pay(orderId: string, method: string): Order {
  const db = getDb();

  const order = getOrder(orderId);
  if (!order) {
    throw new Error('订单不存在');
  }

  if (order.status !== 'pending_payment') {
    throw new Error('订单状态不允许支付');
  }

  const paymentNo = `PAY${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
  const paidAt = new Date().toISOString();

  db.prepare(
    `UPDATE orders SET status = ?, payment_no = ?, paid_at = ? WHERE id = ?`
  ).run('paid', paymentNo, paidAt, orderId);

  const updatedRow = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as any;
  return rowToOrder(updatedRow);
}

export function updateOrderStatus(orderId: string, status: OrderStatus): Order {
  const db = getDb();

  const order = getOrder(orderId);
  if (!order) {
    throw new Error('订单不存在');
  }

  const validStatuses: OrderStatus[] = [
    'pending_payment',
    'paid',
    'measuring',
    'pattern_making',
    'production',
    'completed',
    'closed',
  ];

  if (!validStatuses.includes(status)) {
    throw new Error('无效的订单状态');
  }

  db.prepare(`UPDATE orders SET status = ? WHERE id = ?`).run(status, orderId);

  const updatedRow = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as any;
  return rowToOrder(updatedRow);
}
