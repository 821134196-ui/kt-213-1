import { getDb, generateId } from '../repositories/db.js';
import {
  generatePattern as engineGeneratePattern,
  type PatternGenerationResult,
} from './patternEngine.js';
import { getMeasurementById } from './measurementService.js';
import type { PatternParams, StyleType } from '../../shared/types.js';

export interface PatternRecord {
  id: string;
  orderId: string;
  measurementId: string;
  version: number;
  params: PatternParams;
  gradingResult: Record<string, number>;
  status: 'draft' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
}

interface PatternRow {
  id: string;
  order_id: string;
  measurement_id: string;
  version: number;
  params: string;
  grading_result: string;
  status: string;
  approved_by: string | null;
  approved_at: string | null;
  created_at: string;
}

function rowToRecord(row: PatternRow): PatternRecord {
  return {
    id: row.id,
    orderId: row.order_id,
    measurementId: row.measurement_id,
    version: row.version,
    params: JSON.parse(row.params) as PatternParams,
    gradingResult: JSON.parse(row.grading_result) as Record<string, number>,
    status: row.status as 'draft' | 'approved' | 'rejected',
    approvedBy: row.approved_by ?? undefined,
    approvedAt: row.approved_at ?? undefined,
    createdAt: row.created_at,
  };
}

export function generatePattern(
  measurementId: string,
  orderId: string,
  styleType: StyleType,
): PatternRecord {
  const db = getDb();

  const measurement = getMeasurementById(measurementId);
  if (!measurement) {
    throw new Error('量体记录不存在');
  }

  const result: PatternGenerationResult = engineGeneratePattern(
    measurement.data,
    styleType,
  );

  const existingVersions = db
    .prepare(
      'SELECT COUNT(*) as count FROM patterns WHERE order_id = ?',
    )
    .get(orderId) as { count: number };

  const version = existingVersions.count + 1;
  const id = generateId('pat');

  const stmt = db.prepare(`
    INSERT INTO patterns (id, order_id, measurement_id, version, params, grading_result, status)
    VALUES (?, ?, ?, ?, ?, ?, 'draft')
  `);

  stmt.run(
    id,
    orderId,
    measurementId,
    version,
    JSON.stringify(result.params),
    JSON.stringify(result.gradingResults.M),
  );

  const row = db
    .prepare('SELECT * FROM patterns WHERE id = ?')
    .get(id) as PatternRow;

  return rowToRecord(row);
}

export function getPattern(id: string): PatternRecord | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM patterns WHERE id = ?')
    .get(id) as PatternRow | undefined;

  return row ? rowToRecord(row) : null;
}

export function approvePattern(
  id: string,
  approvedBy: string,
): PatternRecord | null {
  const db = getDb();

  const stmt = db.prepare(`
    UPDATE patterns
    SET status = 'approved', approved_by = ?, approved_at = datetime('now')
    WHERE id = ?
  `);

  const result = stmt.run(approvedBy, id);

  if (result.changes === 0) {
    return null;
  }

  return getPattern(id);
}

export function rejectPattern(
  id: string,
  reason: string,
  rejectedBy: string,
): PatternRecord | null {
  const db = getDb();

  const stmt = db.prepare(`
    UPDATE patterns
    SET status = 'rejected', approved_by = ?, approved_at = datetime('now')
    WHERE id = ?
  `);

  const result = stmt.run(rejectedBy, id);

  if (result.changes === 0) {
    return null;
  }

  return getPattern(id);
}

export function getPatternVersions(orderId: string): PatternRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      'SELECT * FROM patterns WHERE order_id = ? ORDER BY version DESC',
    )
    .all(orderId) as PatternRow[];

  return rows.map(rowToRecord);
}

export function getLatestPattern(orderId: string): PatternRecord | null {
  const db = getDb();
  const row = db
    .prepare(
      'SELECT * FROM patterns WHERE order_id = ? ORDER BY version DESC LIMIT 1',
    )
    .get(orderId) as PatternRow | undefined;

  return row ? rowToRecord(row) : null;
}
