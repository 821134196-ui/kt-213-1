import { getDb, generateId } from '../repositories/db.js'
import type { Fabric, PaginatedResponse } from '../../shared/types.js'

interface FabricCreateData {
  name: string
  code: string
  composition: string
  season: string[]
  weight: number
  width: number
  pricePerMeter: number
  stockMeter?: number
  colorSwatches: { name: string; hex: string }[]
  thumbnail?: string
  description?: string
  suitableStyles?: string[]
  careInstructions?: string[]
  physicalParams?: {
    shrinkage: number
    pilling: string
    breathability: string
  }
  inStock?: boolean
}

interface StockLogEntry {
  id: string
  fabricId: string
  changeMeter: number
  reason: string
  note?: string
  createdAt: string
}

function rowToFabric(row: any): Fabric {
  return {
    id: row.id,
    name: row.name,
    code: row.code,
    composition: row.composition,
    season: JSON.parse(row.season),
    weight: row.weight,
    width: row.width,
    pricePerMeter: row.price_per_meter,
    stockMeter: row.stock_meter,
    colorSwatches: JSON.parse(row.color_swatches),
    thumbnail: row.thumbnail,
    inStock: row.in_stock === 1,
    description: row.description || '',
    suitableStyles: row.suitable_styles ? JSON.parse(row.suitable_styles) : [],
    careInstructions: row.care_instructions ? JSON.parse(row.care_instructions) : [],
    physicalParams: row.physical_params ? JSON.parse(row.physical_params) : { shrinkage: 0, pilling: '', breathability: '' },
  }
}

function rowToStockLog(row: any): StockLogEntry {
  return {
    id: row.id,
    fabricId: row.fabric_id,
    changeMeter: row.change_meter,
    reason: row.reason,
    note: row.note,
    createdAt: row.created_at,
  }
}

export function createFabric(data: FabricCreateData): Fabric {
  const db = getDb()
  const id = generateId('fab')

  const stmt = db.prepare(`
    INSERT INTO fabrics (
      id, name, code, composition, season, weight, width,
      price_per_meter, stock_meter, color_swatches, thumbnail,
      description, suitable_styles, care_instructions, physical_params, in_stock
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  stmt.run(
    id,
    data.name,
    data.code,
    data.composition,
    JSON.stringify(data.season),
    data.weight,
    data.width,
    data.pricePerMeter,
    data.stockMeter ?? 0,
    JSON.stringify(data.colorSwatches),
    data.thumbnail || null,
    data.description || null,
    data.suitableStyles ? JSON.stringify(data.suitableStyles) : null,
    data.careInstructions ? JSON.stringify(data.careInstructions) : null,
    data.physicalParams ? JSON.stringify(data.physicalParams) : null,
    data.inStock !== false ? 1 : 0,
  )

  return getFabric(id)!
}

export function getFabrics(
  season?: string,
  composition?: string,
  inStock?: boolean,
  page: number = 1,
  pageSize: number = 20,
): PaginatedResponse<Fabric> {
  const db = getDb()

  const whereClauses: string[] = []
  const params: any[] = []

  if (season) {
    whereClauses.push('season LIKE ?')
    params.push(`%"${season}"%`)
  }

  if (composition) {
    whereClauses.push('composition LIKE ?')
    params.push(`%${composition}%`)
  }

  if (inStock !== undefined) {
    whereClauses.push('in_stock = ?')
    params.push(inStock ? 1 : 0)
  }

  const whereSql = whereClauses.length > 0 ? 'WHERE ' + whereClauses.join(' AND ') : ''

  const countStmt = db.prepare(`SELECT COUNT(*) as count FROM fabrics ${whereSql}`)
  const total = (countStmt.get(...params) as any).count

  const offset = (page - 1) * pageSize
  const rowsStmt = db.prepare(`
    SELECT * FROM fabrics ${whereSql}
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `)
  const rows = rowsStmt.all(...params, pageSize, offset) as any[]

  return {
    items: rows.map(rowToFabric),
    total,
    page,
    pageSize,
  }
}

export function getFabric(id: string): Fabric | null {
  const db = getDb()
  const row = db.prepare('SELECT * FROM fabrics WHERE id = ?').get(id) as any
  if (!row) return null
  return rowToFabric(row)
}

export function updateStock(
  id: string,
  changeMeter: number,
  reason: string,
  note?: string,
): Fabric {
  const db = getDb()

  const fabric = getFabric(id)
  if (!fabric) {
    throw new Error('Fabric not found')
  }

  const newStock = fabric.stockMeter + changeMeter
  if (newStock < 0) {
    throw new Error('Insufficient stock')
  }

  const updateStmt = db.prepare('UPDATE fabrics SET stock_meter = ? WHERE id = ?')
  updateStmt.run(newStock, id)

  const logId = generateId('fsl')
  const logStmt = db.prepare(`
    INSERT INTO fabric_stock_logs (id, fabric_id, change_meter, reason, note)
    VALUES (?, ?, ?, ?, ?)
  `)
  logStmt.run(logId, id, changeMeter, reason, note || null)

  return getFabric(id)!
}

export function getStockLogs(fabricId: string): StockLogEntry[] {
  const db = getDb()
  const rows = db.prepare(`
    SELECT * FROM fabric_stock_logs
    WHERE fabric_id = ?
    ORDER BY created_at DESC
  `).all(fabricId) as any[]

  return rows.map(rowToStockLog)
}
