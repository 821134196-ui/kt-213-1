import { getDb, generateId } from '../repositories/db.js';
import type { DeliveryInfo } from '../../shared/types.js';

interface DeliveryRow {
  id: string;
  order_id: string;
  carrier: string | null;
  tracking_no: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  status: string;
  created_at: string;
}

function rowToDelivery(row: DeliveryRow): DeliveryInfo {
  return {
    id: row.id,
    orderId: row.order_id,
    carrier: row.carrier || '',
    trackingNo: row.tracking_no || '',
    shippedAt: row.shipped_at || '',
    deliveredAt: row.delivered_at || undefined,
    status: row.status as 'preparing' | 'shipped' | 'delivered',
  };
}

export function ship(orderId: string, carrier: string, trackingNo: string): DeliveryInfo {
  const db = getDb();

  const existing = db.prepare('SELECT * FROM deliveries WHERE order_id = ?').get(orderId) as DeliveryRow | undefined;

  const now = new Date().toISOString();

  if (existing) {
    const stmt = db.prepare(`
      UPDATE deliveries
      SET carrier = ?, tracking_no = ?, shipped_at = ?, status = 'shipped'
      WHERE order_id = ?
    `);
    stmt.run(carrier, trackingNo, now, orderId);

    const updated = db.prepare('SELECT * FROM deliveries WHERE order_id = ?').get(orderId) as DeliveryRow;
    return rowToDelivery(updated);
  }

  const id = generateId('del');
  const stmt = db.prepare(`
    INSERT INTO deliveries (id, order_id, carrier, tracking_no, shipped_at, status)
    VALUES (?, ?, ?, ?, ?, 'shipped')
  `);
  stmt.run(id, orderId, carrier, trackingNo, now);

  const row = db.prepare('SELECT * FROM deliveries WHERE id = ?').get(id) as DeliveryRow;
  return rowToDelivery(row);
}

export function getDelivery(orderId: string): DeliveryInfo | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM deliveries WHERE order_id = ?').get(orderId) as DeliveryRow | undefined;

  if (!row) {
    return null;
  }

  return rowToDelivery(row);
}

export function confirmDelivery(orderId: string): DeliveryInfo {
  const db = getDb();
  const now = new Date().toISOString();

  const stmt = db.prepare(`
    UPDATE deliveries
    SET status = 'delivered', delivered_at = ?
    WHERE order_id = ?
  `);
  stmt.run(now, orderId);

  const row = db.prepare('SELECT * FROM deliveries WHERE order_id = ?').get(orderId) as DeliveryRow;
  return rowToDelivery(row);
}
