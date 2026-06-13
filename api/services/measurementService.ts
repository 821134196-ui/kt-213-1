import { getDb, generateId } from '../repositories/db.js';
import type { MeasurementData } from '../../shared/types.js';

export interface MeasurementRecord {
  id: string;
  orderId: string;
  customerId: string;
  tailorId: string;
  data: MeasurementData;
  specialNotes?: string;
  photos?: string[];
  createdAt: string;
  updatedAt: string;
}

interface MeasurementRow {
  id: string;
  order_id: string;
  customer_id: string;
  tailor_id: string;
  data: string;
  special_notes: string | null;
  photos: string | null;
  created_at: string;
  updated_at: string;
}

function rowToRecord(row: MeasurementRow): MeasurementRecord {
  return {
    id: row.id,
    orderId: row.order_id,
    customerId: row.customer_id,
    tailorId: row.tailor_id,
    data: JSON.parse(row.data) as MeasurementData,
    specialNotes: row.special_notes ?? undefined,
    photos: row.photos ? (JSON.parse(row.photos) as string[]) : undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createMeasurement(data: {
  orderId: string;
  customerId: string;
  tailorId: string;
  data: MeasurementData;
  specialNotes?: string;
  photos?: string[];
}): MeasurementRecord {
  const db = getDb();
  const id = generateId('meas');

  const stmt = db.prepare(`
    INSERT INTO measurements (id, order_id, customer_id, tailor_id, data, special_notes, photos)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    data.orderId,
    data.customerId,
    data.tailorId,
    JSON.stringify(data.data),
    data.specialNotes ?? null,
    data.photos ? JSON.stringify(data.photos) : null,
  );

  const row = db
    .prepare('SELECT * FROM measurements WHERE id = ?')
    .get(id) as MeasurementRow;

  return rowToRecord(row);
}

export function getMeasurement(orderId: string): MeasurementRecord | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM measurements WHERE order_id = ? ORDER BY created_at DESC LIMIT 1')
    .get(orderId) as MeasurementRow | undefined;

  return row ? rowToRecord(row) : null;
}

export function getMeasurementById(id: string): MeasurementRecord | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM measurements WHERE id = ?')
    .get(id) as MeasurementRow | undefined;

  return row ? rowToRecord(row) : null;
}

export function updateMeasurement(
  id: string,
  data: {
    data?: MeasurementData;
    specialNotes?: string;
    photos?: string[];
  },
): MeasurementRecord | null {
  const db = getDb();

  const fields: string[] = [];
  const values: unknown[] = [];

  if (data.data !== undefined) {
    fields.push('data = ?');
    values.push(JSON.stringify(data.data));
  }
  if (data.specialNotes !== undefined) {
    fields.push('special_notes = ?');
    values.push(data.specialNotes ?? null);
  }
  if (data.photos !== undefined) {
    fields.push('photos = ?');
    values.push(data.photos ? JSON.stringify(data.photos) : null);
  }

  if (fields.length === 0) {
    return getMeasurementById(id);
  }

  fields.push("updated_at = datetime('now')");
  values.push(id);

  const stmt = db.prepare(`
    UPDATE measurements
    SET ${fields.join(', ')}
    WHERE id = ?
  `);

  stmt.run(...values);

  return getMeasurementById(id);
}

export function getCustomerHistory(customerId: string): MeasurementRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      'SELECT * FROM measurements WHERE customer_id = ? ORDER BY created_at DESC',
    )
    .all(customerId) as MeasurementRow[];

  return rows.map(rowToRecord);
}

export interface MeasurementDiff {
  [key: string]: {
    previous: number;
    current: number;
    diff: number;
  };
}

export function calculateDiff(records: MeasurementRecord[]): MeasurementDiff {
  if (records.length < 2) {
    return {};
  }

  const sorted = [...records].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const latest = sorted[0].data;
  const previous = sorted[1].data;

  const diff: MeasurementDiff = {};

  const numericKeys = Object.keys(latest).filter(
    (key) => typeof (latest as unknown as Record<string, unknown>)[key] === 'number',
  ) as (keyof MeasurementData)[];

  for (const key of numericKeys) {
    const prevVal = previous[key] as number | undefined;
    const currVal = latest[key] as number | undefined;

    if (prevVal !== undefined && currVal !== undefined) {
      diff[key] = {
        previous: prevVal,
        current: currVal,
        diff: Number((currVal - prevVal).toFixed(2)),
      };
    }
  }

  return diff;
}
