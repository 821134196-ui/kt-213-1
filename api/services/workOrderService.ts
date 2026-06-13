import { getDb, generateId } from '../repositories/db.js'
import type {
  WorkOrder,
  WorkOrderStatus,
  WorkOrderEvent,
  QCResult,
  FittingResult,
  PaginatedResponse,
  Order,
  StyleConfig,
} from '../../shared/types.js'

const validTransitions: Record<WorkOrderStatus, WorkOrderStatus[]> = {
  pending: ['cutting'],
  cutting: ['sewing'],
  sewing: ['fitting_pending', 'ironing'],
  fitting_pending: ['fitting_in_progress'],
  fitting_in_progress: ['sewing', 'ironing'],
  ironing: ['qc'],
  qc: ['sewing', 'completed'],
  completed: ['shipped'],
  shipped: ['delivered'],
  delivered: ['aftersale', 'closed'],
  aftersale: ['closed'],
  closed: [],
}

const statusToStation: Record<WorkOrderStatus, string> = {
  pending: 'pending',
  cutting: 'cutting',
  sewing: 'sewing',
  fitting_pending: 'fitting',
  fitting_in_progress: 'fitting',
  ironing: 'ironing',
  qc: 'qc',
  completed: 'completed',
  shipped: 'shipping',
  delivered: 'delivered',
  aftersale: 'aftersale',
  closed: 'closed',
}

function rowToWorkOrder(row: any): WorkOrder {
  return {
    id: row.id,
    orderId: row.order_id,
    orderNo: row.order_no,
    patternId: row.pattern_id,
    measurementId: row.measurement_id,
    customerId: row.customer_id,
    customerName: row.customer_name,
    styleType: row.style_type as any,
    styleConfig: JSON.parse(row.style_config),
    fabricName: row.fabric_name,
    status: row.status as WorkOrderStatus,
    currentStation: row.current_station,
    priority: row.priority as any,
    dueDate: row.due_date,
    timeline: JSON.parse(row.timeline),
    qcResults: JSON.parse(row.qc_results),
    fittingResult: row.fitting_result ? JSON.parse(row.fitting_result) : undefined,
    createdAt: row.created_at,
  }
}

function getOrderById(orderId: string): Order | null {
  const db = getDb()
  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as any
  if (!row) return null
  return {
    id: row.id,
    orderNo: row.order_no,
    customerId: row.customer_id,
    customerName: row.customer_name,
    styleType: row.style_type,
    styleConfig: JSON.parse(row.style_config),
    fabricId: row.fabric_id,
    fabricName: row.fabric_name,
    measurementMethod: row.measurement_method,
    status: row.status,
    totalAmount: row.total_amount,
    paymentNo: row.payment_no,
    paidAt: row.paid_at,
    measurementAppointment: row.measurement_appointment,
    shippingAddress: JSON.parse(row.shipping_address),
    workOrderId: row.work_order_id,
    measurementId: row.measurement_id,
    patternId: row.pattern_id,
    createdAt: row.created_at,
  }
}

function nowIso(): string {
  return new Date().toISOString()
}

export function createWorkOrder(orderId: string): WorkOrder {
  const db = getDb()

  const order = getOrderById(orderId)
  if (!order) {
    throw new Error('Order not found')
  }

  if (order.workOrderId) {
    throw new Error('Work order already exists for this order')
  }

  const id = generateId('wo')
  const now = nowIso()

  const initialTimeline: WorkOrderEvent[] = [
    {
      station: 'pending',
      status: 'started',
      operator: 'system',
      timestamp: now,
      notes: '工单已创建',
    },
  ]

  const stmt = db.prepare(`
    INSERT INTO work_orders (
      id, order_id, order_no, pattern_id, measurement_id,
      customer_id, customer_name, style_type, style_config,
      fabric_name, status, current_station, priority, due_date,
      timeline, qc_results, fitting_result
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  const dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()

  stmt.run(
    id,
    order.id,
    order.orderNo,
    order.patternId || '',
    order.measurementId || '',
    order.customerId,
    order.customerName,
    order.styleType,
    JSON.stringify(order.styleConfig),
    order.fabricName,
    'pending',
    'pending',
    'normal',
    dueDate,
    JSON.stringify(initialTimeline),
    JSON.stringify([]),
    null,
  )

  const updateOrderStmt = db.prepare('UPDATE orders SET work_order_id = ? WHERE id = ?')
  updateOrderStmt.run(id, orderId)

  return getWorkOrder(id)!
}

export function getWorkOrders(
  status?: WorkOrderStatus,
  station?: string,
  page: number = 1,
  pageSize: number = 20,
): PaginatedResponse<WorkOrder> {
  const db = getDb()

  const whereClauses: string[] = []
  const params: any[] = []

  if (status) {
    whereClauses.push('status = ?')
    params.push(status)
  }

  if (station) {
    whereClauses.push('current_station = ?')
    params.push(station)
  }

  const whereSql = whereClauses.length > 0 ? 'WHERE ' + whereClauses.join(' AND ') : ''

  const countStmt = db.prepare(`SELECT COUNT(*) as count FROM work_orders ${whereSql}`)
  const total = (countStmt.get(...params) as any).count

  const offset = (page - 1) * pageSize
  const rowsStmt = db.prepare(`
    SELECT * FROM work_orders ${whereSql}
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `)
  const rows = rowsStmt.all(...params, pageSize, offset) as any[]

  return {
    items: rows.map(rowToWorkOrder),
    total,
    page,
    pageSize,
  }
}

export function getWorkOrder(id: string): WorkOrder | null {
  const db = getDb()
  const row = db.prepare('SELECT * FROM work_orders WHERE id = ?').get(id) as any
  if (!row) return null
  return rowToWorkOrder(row)
}

function addTimelineEvent(
  workOrder: WorkOrder,
  event: Omit<WorkOrderEvent, 'timestamp'> & { timestamp?: string },
): WorkOrderEvent[] {
  const newEvent: WorkOrderEvent = {
    ...event,
    timestamp: event.timestamp || nowIso(),
  }
  return [...workOrder.timeline, newEvent]
}

export function transition(
  id: string,
  targetStatus: WorkOrderStatus,
  operator: string,
  notes?: string,
): WorkOrder {
  const db = getDb()

  const workOrder = getWorkOrder(id)
  if (!workOrder) {
    throw new Error('Work order not found')
  }

  const currentStatus = workOrder.status
  const allowedTargets = validTransitions[currentStatus]

  if (!allowedTargets || !allowedTargets.includes(targetStatus)) {
    throw new Error(
      `Invalid state transition: ${currentStatus} → ${targetStatus}`,
    )
  }

  let timeline = workOrder.timeline
  const now = nowIso()

  const currentStation = statusToStation[currentStatus]
  const targetStation = statusToStation[targetStatus]

  if (currentStation !== targetStation || currentStatus === 'qc') {
    timeline = [
      ...timeline,
      {
        station: currentStation,
        status: 'completed' as const,
        operator,
        timestamp: now,
        notes: notes || `完成 ${currentStation} 工序`,
      },
    ]
  }

  timeline = [
    ...timeline,
    {
      station: targetStation,
      status: 'started' as const,
      operator,
      timestamp: now,
      notes: notes || `开始 ${targetStation} 工序`,
    },
  ]

  const stmt = db.prepare(`
    UPDATE work_orders
    SET status = ?, current_station = ?, timeline = ?
    WHERE id = ?
  `)

  stmt.run(targetStatus, targetStation, JSON.stringify(timeline), id)

  return getWorkOrder(id)!
}

export function submitQC(
  id: string,
  qcResult: Omit<QCResult, 'timestamp'>,
): WorkOrder {
  const db = getDb()

  const workOrder = getWorkOrder(id)
  if (!workOrder) {
    throw new Error('Work order not found')
  }

  if (workOrder.status !== 'qc') {
    throw new Error('Work order is not in QC status')
  }

  const now = nowIso()
  const fullQcResult: QCResult = {
    ...qcResult,
    timestamp: now,
  }

  const qcResults = [...workOrder.qcResults, fullQcResult]

  const timeline = [
    ...workOrder.timeline,
    {
      station: 'qc',
      status: qcResult.passed ? ('completed' as const) : ('failed' as const),
      operator: qcResult.inspector,
      timestamp: now,
      notes: qcResult.passed ? '质检通过' : '质检不合格，需返修',
    },
  ]

  const targetStatus = qcResult.passed ? 'completed' : 'sewing'
  const targetStation = statusToStation[targetStatus]

  if (qcResult.passed) {
    timeline.push({
      station: 'completed',
      status: 'started',
      operator: qcResult.inspector,
      timestamp: now,
      notes: '生产完成',
    })
  }

  const stmt = db.prepare(`
    UPDATE work_orders
    SET status = ?, current_station = ?, qc_results = ?, timeline = ?
    WHERE id = ?
  `)

  stmt.run(targetStatus, targetStation, JSON.stringify(qcResults), JSON.stringify(timeline), id)

  return getWorkOrder(id)!
}

export function submitFitting(
  id: string,
  fittingResult: Omit<FittingResult, 'timestamp'>,
): WorkOrder {
  const db = getDb()

  const workOrder = getWorkOrder(id)
  if (!workOrder) {
    throw new Error('Work order not found')
  }

  if (workOrder.status !== 'fitting_in_progress') {
    throw new Error('Work order is not in fitting progress status')
  }

  const now = nowIso()
  const fullFittingResult: FittingResult = {
    ...fittingResult,
    timestamp: now,
  }

  const targetStatus = fittingResult.passed ? 'ironing' : 'sewing'
  const targetStation = statusToStation[targetStatus]

  let timeline = [
    ...workOrder.timeline,
    {
      station: 'fitting',
      status: fittingResult.passed ? ('completed' as const) : ('failed' as const),
      operator: fittingResult.tailorId,
      timestamp: now,
      notes: fittingResult.passed ? '试穿通过' : '试穿未通过，需返修',
    },
  ]

  timeline.push({
    station: targetStation,
    status: 'started',
    operator: fittingResult.tailorId,
    timestamp: now,
    notes: fittingResult.passed ? '开始整烫' : '返回缝制返修',
  })

  const stmt = db.prepare(`
    UPDATE work_orders
    SET status = ?, current_station = ?, fitting_result = ?, timeline = ?
    WHERE id = ?
  `)

  stmt.run(
    targetStatus,
    targetStation,
    JSON.stringify(fullFittingResult),
    JSON.stringify(timeline),
    id,
  )

  return getWorkOrder(id)!
}

export function reportDefect(
  id: string,
  defectData: {
    description: string
    reporter: string
    category?: string
    severity?: 'minor' | 'major' | 'critical'
  },
): WorkOrder {
  const db = getDb()

  const workOrder = getWorkOrder(id)
  if (!workOrder) {
    throw new Error('Work order not found')
  }

  const now = nowIso()
  const notes = [
    defectData.category ? `[${defectData.category}]` : '',
    defectData.severity ? `[${defectData.severity}]` : '',
    defectData.description,
  ].filter(Boolean).join(' ')

  const timeline = [
    ...workOrder.timeline,
    {
      station: workOrder.currentStation,
      status: 'failed' as const,
      operator: defectData.reporter,
      timestamp: now,
      notes: `缺陷上报: ${notes}`,
    },
  ]

  const stmt = db.prepare(`
    UPDATE work_orders SET timeline = ? WHERE id = ?
  `)

  stmt.run(JSON.stringify(timeline), id)

  return getWorkOrder(id)!
}
