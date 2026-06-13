import { getDb, generateId } from '../repositories/db.js';
import type { AftersaleRecord } from '../../shared/types.js';

interface AftersaleRow {
  id: string;
  order_id: string;
  type: string;
  description: string;
  photos: string | null;
  status: string;
  timeline: string;
  created_at: string;
}

interface CreateAftersaleData {
  orderId: string;
  type: 'alteration' | 'repair' | 'remake';
  description: string;
  photos?: string[];
}

function rowToAftersale(row: AftersaleRow): AftersaleRecord {
  return {
    id: row.id,
    orderId: row.order_id,
    type: row.type as 'alteration' | 'repair' | 'remake',
    description: row.description,
    photos: row.photos ? JSON.parse(row.photos) : [],
    status: row.status as 'pending' | 'in_progress' | 'completed' | 'rejected',
    timeline: JSON.parse(row.timeline),
    createdAt: row.created_at,
  };
}

export function createAftersale(data: CreateAftersaleData): AftersaleRecord {
  const db = getDb();
  const id = generateId('as');
  const now = new Date().toISOString();

  const initialTimeline = [
    {
      event: '提交售后申请',
      timestamp: now,
      operator: 'customer',
    },
  ];

  const photosJson = data.photos ? JSON.stringify(data.photos) : null;
  const timelineJson = JSON.stringify(initialTimeline);

  const stmt = db.prepare(`
    INSERT INTO aftersale_records (id, order_id, type, description, photos, status, timeline)
    VALUES (?, ?, ?, ?, ?, 'pending', ?)
  `);
  stmt.run(id, data.orderId, data.type, data.description, photosJson, timelineJson);

  const row = db.prepare('SELECT * FROM aftersale_records WHERE id = ?').get(id) as AftersaleRow;
  return rowToAftersale(row);
}

export function getAftersale(id: string): AftersaleRecord | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM aftersale_records WHERE id = ?').get(id) as AftersaleRow | undefined;

  if (!row) {
    return null;
  }

  return rowToAftersale(row);
}

export function getOrderAftersales(orderId: string): AftersaleRecord[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM aftersale_records WHERE order_id = ? ORDER BY created_at DESC').all(orderId) as AftersaleRow[];

  return rows.map(rowToAftersale);
}

export function processAftersale(
  id: string,
  status: 'in_progress' | 'completed' | 'rejected',
  operator: string,
  note?: string
): AftersaleRecord | null {
  const db = getDb();
  const now = new Date().toISOString();

  const existing = db.prepare('SELECT * FROM aftersale_records WHERE id = ?').get(id) as AftersaleRow | undefined;

  if (!existing) {
    return null;
  }

  const timeline = JSON.parse(existing.timeline) as Array<{ event: string; timestamp: string; operator: string }>;

  const eventMap: Record<string, string> = {
    in_progress: '开始处理售后',
    completed: '售后处理完成',
    rejected: '售后申请已拒绝',
  };

  timeline.push({
    event: note ? `${eventMap[status]} - ${note}` : eventMap[status],
    timestamp: now,
    operator,
  });

  const stmt = db.prepare(`
    UPDATE aftersale_records
    SET status = ?, timeline = ?
    WHERE id = ?
  `);
  stmt.run(status, JSON.stringify(timeline), id);

  const updated = db.prepare('SELECT * FROM aftersale_records WHERE id = ?').get(id) as AftersaleRow;
  return rowToAftersale(updated);
}
