import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { RefreshCw, Plus } from 'lucide-react'
import KanbanColumn from '@/components/shared/KanbanColumn'
import { useFactoryStore } from '@/stores/factoryStore'
import type { WorkOrder } from '../../../shared/types'

const mockWorkOrders: WorkOrder[] = [
  {
    id: 'wo-001',
    orderId: 'ord-001',
    orderNo: 'GD20240601001',
    patternId: 'pat-001',
    measurementId: 'meas-001',
    customerId: 'cust-001',
    customerName: '王先生',
    styleType: 'suit',
    styleConfig: {
      collarType: '平驳领',
      sleeveType: '长袖',
      placketType: '单排扣',
      pocketType: '贴袋',
      buttonType: '牛角扣',
    },
    fabricName: '藏青色精纺羊毛',
    status: 'cutting',
    currentStation: '裁剪',
    priority: 'normal',
    dueDate: '2024-06-15',
    timeline: [],
    qcResults: [],
    createdAt: '2024-06-01T10:00:00Z',
  },
  {
    id: 'wo-002',
    orderId: 'ord-002',
    orderNo: 'GD20240601002',
    patternId: 'pat-002',
    measurementId: 'meas-002',
    customerId: 'cust-002',
    customerName: '李女士',
    styleType: 'shirt',
    styleConfig: {
      collarType: '小方领',
      sleeveType: '短袖',
      placketType: '明门襟',
      pocketType: '无口袋',
      buttonType: '贝壳扣',
    },
    fabricName: '白色高支棉',
    status: 'sewing',
    currentStation: '缝制',
    priority: 'urgent',
    dueDate: '2024-06-10',
    timeline: [],
    qcResults: [],
    createdAt: '2024-06-02T09:00:00Z',
  },
  {
    id: 'wo-003',
    orderId: 'ord-003',
    orderNo: 'GD20240601003',
    patternId: 'pat-003',
    measurementId: 'meas-003',
    customerId: 'cust-003',
    customerName: '张总',
    styleType: 'suit',
    styleConfig: {
      collarType: '戗驳领',
      sleeveType: '长袖',
      placketType: '双排扣',
      pocketType: '嵌线袋',
      buttonType: '金属扣',
      vestType: 'U型领马甲',
    },
    fabricName: '深灰色法兰绒',
    status: 'ironing',
    currentStation: '整烫',
    priority: 'normal',
    dueDate: '2024-06-20',
    timeline: [],
    qcResults: [],
    createdAt: '2024-06-03T14:00:00Z',
  },
  {
    id: 'wo-004',
    orderId: 'ord-004',
    orderNo: 'GD20240601004',
    patternId: 'pat-004',
    measurementId: 'meas-004',
    customerId: 'cust-004',
    customerName: '陈先生',
    styleType: 'suit',
    styleConfig: {
      collarType: '平驳领',
      sleeveType: '长袖',
      placketType: '单排扣',
      pocketType: '贴袋',
      buttonType: '牛角扣',
    },
    fabricName: '深蓝色华达呢',
    status: 'qc',
    currentStation: '质检',
    priority: 'overdue',
    dueDate: '2024-06-05',
    timeline: [],
    qcResults: [],
    createdAt: '2024-05-28T11:00:00Z',
  },
  {
    id: 'wo-005',
    orderId: 'ord-005',
    orderNo: 'GD20240601005',
    patternId: 'pat-005',
    measurementId: 'meas-005',
    customerId: 'cust-005',
    customerName: '刘女士',
    styleType: 'shirt',
    styleConfig: {
      collarType: '温莎领',
      sleeveType: '长袖',
      placketType: '暗门襟',
      pocketType: '贴袋',
      buttonType: '珍珠扣',
    },
    fabricName: '粉色提花棉',
    status: 'cutting',
    currentStation: '裁剪',
    priority: 'urgent',
    dueDate: '2024-06-12',
    timeline: [],
    qcResults: [],
    createdAt: '2024-06-04T16:00:00Z',
  },
  {
    id: 'wo-006',
    orderId: 'ord-006',
    orderNo: 'GD20240601006',
    patternId: 'pat-006',
    measurementId: 'meas-006',
    customerId: 'cust-006',
    customerName: '赵先生',
    styleType: 'suit',
    styleConfig: {
      collarType: '青果领',
      sleeveType: '长袖',
      placketType: '单排扣',
      pocketType: '嵌线袋',
      buttonType: '绸缎扣',
    },
    fabricName: '黑色丝绒',
    status: 'sewing',
    currentStation: '缝制',
    priority: 'normal',
    dueDate: '2024-06-25',
    timeline: [],
    qcResults: [],
    createdAt: '2024-06-05T10:00:00Z',
  },
]

interface KanbanColumn {
  key: string
  title: string
  status: string
  color: 'blue' | 'green' | 'amber' | 'purple'
}

const columns: KanbanColumn[] = [
  { key: 'cutting', title: '裁剪', status: 'cutting', color: 'blue' },
  { key: 'sewing', title: '缝制', status: 'sewing', color: 'purple' },
  { key: 'ironing', title: '整烫', status: 'ironing', color: 'amber' },
  { key: 'qc', title: '质检', status: 'qc', color: 'green' },
]

export default function KanbanBoard() {
  const navigate = useNavigate()
  const { workOrders, loading, fetchWorkOrders } = useFactoryStore()
  const [displayOrders, setDisplayOrders] = useState<WorkOrder[]>(mockWorkOrders)

  useEffect(() => {
    fetchWorkOrders()
  }, [fetchWorkOrders])

  useEffect(() => {
    if (workOrders.length > 0) {
      setDisplayOrders(workOrders)
    }
  }, [workOrders])

  const getWorkOrdersByStatus = (status: string) => {
    return displayOrders.filter((wo) => wo.status === status)
  }

  const handleCardClick = (workOrder: WorkOrder) => {
    navigate(`/factory/work-orders/${workOrder.id}`)
  }

  const handleRefresh = () => {
    fetchWorkOrders()
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">工单看板</h1>
          <p className="text-sm text-gray-500 mt-1">管理各工序工单进度</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            刷新
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors">
            <Plus size={16} />
            新建工单
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-4 gap-4 min-h-0">
        {columns.map((column) => (
          <KanbanColumn
            key={column.key}
            title={column.title}
            color={column.color}
            workOrders={getWorkOrdersByStatus(column.status)}
            onCardClick={handleCardClick}
          />
        ))}
      </div>
    </div>
  )
}
