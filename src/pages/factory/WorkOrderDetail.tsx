import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Play,
  CheckCircle,
  AlertTriangle,
  FileText,
  Ruler,
  Clock,
  Package,
  ChevronRight,
} from 'lucide-react'
import QCForm from '@/components/shared/QCForm'
import Timeline from '@/components/shared/Timeline'
import { useFactoryStore } from '@/stores/factoryStore'
import { cn } from '@/lib/utils'
import type { WorkOrder, WorkOrderEvent, QCResult } from '../../../shared/types'

const statusSteps = [
  { key: 'pending', label: '待排产' },
  { key: 'cutting', label: '裁剪' },
  { key: 'sewing', label: '缝制' },
  { key: 'ironing', label: '整烫' },
  { key: 'qc', label: '质检' },
  { key: 'completed', label: '完工' },
]

const mockWorkOrder: WorkOrder = {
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
    liningType: '全里衬',
    vestType: '无',
    pantType: '西裤',
  },
  fabricName: '藏青色精纺羊毛',
  status: 'cutting',
  currentStation: '裁剪',
  priority: 'normal',
  dueDate: '2024-06-15',
  timeline: [
    { station: '待排产', status: 'completed', operator: '系统', timestamp: '2024-06-01 10:00' },
    { station: '裁剪', status: 'started', operator: '张师傅', timestamp: '2024-06-02 09:30', notes: '开始裁剪' },
  ],
  qcResults: [],
  createdAt: '2024-06-01T10:00:00Z',
}

const mockTimeline = [
  { id: '1', title: '工单创建', description: '系统自动生成工单', timestamp: '06-01 10:00', status: 'completed' as const },
  { id: '2', title: '开始裁剪', description: '张师傅开始裁剪工序', timestamp: '06-02 09:30', status: 'current' as const },
  { id: '3', title: '缝制工序', timestamp: '待开始', status: 'pending' as const },
  { id: '4', title: '整烫工序', timestamp: '待开始', status: 'pending' as const },
  { id: '5', title: '质量检验', timestamp: '待开始', status: 'pending' as const },
  { id: '6', title: '工单完成', timestamp: '预计 06-15', status: 'pending' as const },
]

const mockMeasurementData = {
  neckCircumference: 40,
  shoulderWidth: 46,
  chestCircumference: 102,
  waistCircumference: 88,
  backLength: 52,
  armLength: 62,
  hipCircumference: 96,
  outseamLength: 108,
  shoulderType: 'normal' as const,
  chestType: 'normal' as const,
  backType: 'normal' as const,
  bellyType: 'normal' as const,
  postureType: 'normal' as const,
}

export default function WorkOrderDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentWorkOrder, loading, fetchWorkOrder, transitionWorkOrder, submitQC } = useFactoryStore()
  const [workOrder, setWorkOrder] = useState<WorkOrder>(mockWorkOrder)
  const [notes, setNotes] = useState('')
  const [showQCForm, setShowQCForm] = useState(false)
  const [showMeasurement, setShowMeasurement] = useState(false)

  useEffect(() => {
    if (id) {
      fetchWorkOrder(id)
    }
  }, [id, fetchWorkOrder])

  useEffect(() => {
    if (currentWorkOrder) {
      setWorkOrder(currentWorkOrder)
    }
  }, [currentWorkOrder])

  const currentStepIndex = statusSteps.findIndex((s) => s.key === workOrder.status)

  const handleStartNext = async () => {
    if (currentStepIndex < statusSteps.length - 1) {
      const nextStatus = statusSteps[currentStepIndex + 1].key
      await transitionWorkOrder(workOrder.id, nextStatus, '张师傅', notes)
      setNotes('')
    }
  }

  const handleCompleteCurrent = async () => {
    await transitionWorkOrder(workOrder.id, workOrder.status, '张师傅', notes)
  }

  const handleReportDefect = () => {
    alert('异常上报功能开发中')
  }

  const handleQCSubmit = (items: any[]) => {
    const allPassed = items.every((item) => item.passed === true)
    const qcResult: QCResult = {
      passed: allPassed,
      items: items.map((item) => ({
        name: item.name,
        passed: item.passed === true,
        note: item.note,
      })),
      inspector: '张师傅',
      timestamp: new Date().toISOString(),
    }
    submitQC(workOrder.id, qcResult)
    setShowQCForm(false)
  }

  const priorityMap = {
    normal: { label: '普通', className: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300' },
    urgent: { label: '紧急', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
    overdue: { label: '逾期', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  }

  const priorityInfo = priorityMap[workOrder.priority]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/factory/kanban')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {workOrder.orderNo}
            </h1>
            <span className={cn('px-2.5 py-1 rounded text-xs font-medium', priorityInfo.className)}>
              {priorityInfo.label}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {workOrder.customerName} · {workOrder.fabricName}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">工序进度</h2>
        <div className="flex items-center">
          {statusSteps.map((step, index) => (
            <div key={step.key} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                    index < currentStepIndex && 'bg-green-500 text-white',
                    index === currentStepIndex && 'bg-amber-500 text-white ring-4 ring-amber-100 dark:ring-amber-900/30',
                    index > currentStepIndex && 'bg-gray-100 dark:bg-zinc-800 text-gray-400'
                  )}
                >
                  {index < currentStepIndex ? <CheckCircle size={18} /> : index + 1}
                </div>
                <span
                  className={cn(
                    'mt-2 text-xs font-medium',
                    index <= currentStepIndex
                      ? 'text-gray-900 dark:text-gray-100'
                      : 'text-gray-400 dark:text-gray-500'
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < statusSteps.length - 1 && (
                <div
                  className={cn(
                    'flex-1 h-0.5 mx-2',
                    index < currentStepIndex ? 'bg-green-500' : 'bg-gray-200 dark:bg-zinc-700'
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              当前工序：{workOrder.currentStation}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  备注
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="输入工序备注..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:bg-zinc-800 dark:text-gray-100"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleStartNext}
                  disabled={loading}
                  className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 disabled:opacity-50 transition-colors"
                >
                  <Play size={18} />
                  开始下一工序
                </button>
                <button
                  onClick={handleCompleteCurrent}
                  disabled={loading}
                  className="flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 disabled:opacity-50 transition-colors"
                >
                  <CheckCircle size={18} />
                  完成当前工序
                </button>
                <button
                  onClick={handleReportDefect}
                  className="flex items-center gap-2 px-5 py-2.5 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-lg font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <AlertTriangle size={18} />
                  异常上报
                </button>
              </div>
            </div>
          </div>

          {workOrder.status === 'qc' && (
            <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">质检</h2>
                <button
                  onClick={() => setShowQCForm(!showQCForm)}
                  className="text-sm text-amber-600 dark:text-amber-400 hover:underline"
                >
                  {showQCForm ? '收起' : '展开质检表单'}
                </button>
              </div>
              {showQCForm && <QCForm onSubmit={handleQCSubmit} loading={loading} />}
            </div>
          )}

          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">工单时间线</h2>
            <Timeline events={mockTimeline} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <FileText size={18} />
              工单信息
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">订单号</span>
                <span className="text-gray-900 dark:text-gray-100 font-medium">{workOrder.orderNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">客户名称</span>
                <span className="text-gray-900 dark:text-gray-100">{workOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">款式类型</span>
                <span className="text-gray-900 dark:text-gray-100">
                  {workOrder.styleType === 'suit' ? '西装' : '衬衫'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">面料</span>
                <span className="text-gray-900 dark:text-gray-100">{workOrder.fabricName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">截止日期</span>
                <span className={cn(
                  'font-medium',
                  workOrder.priority === 'overdue' ? 'text-red-500' : 'text-gray-900 dark:text-gray-100'
                )}>
                  {workOrder.dueDate}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <button
              onClick={() => setShowMeasurement(!showMeasurement)}
              className="w-full flex items-center justify-between"
            >
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <Ruler size={18} />
                量体数据
              </h3>
              <ChevronRight size={18} className={cn('text-gray-400 transition-transform', showMeasurement && 'rotate-90')} />
            </button>
            {showMeasurement && (
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800 space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">领围</span>
                    <span className="text-gray-900 dark:text-gray-100">{mockMeasurementData.neckCircumference}cm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">肩宽</span>
                    <span className="text-gray-900 dark:text-gray-100">{mockMeasurementData.shoulderWidth}cm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">胸围</span>
                    <span className="text-gray-900 dark:text-gray-100">{mockMeasurementData.chestCircumference}cm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">腰围</span>
                    <span className="text-gray-900 dark:text-gray-100">{mockMeasurementData.waistCircumference}cm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">衣长</span>
                    <span className="text-gray-900 dark:text-gray-100">{mockMeasurementData.backLength}cm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">袖长</span>
                    <span className="text-gray-900 dark:text-gray-100">{mockMeasurementData.armLength}cm</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <Package size={18} />
              版型参数
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">领型</span>
                <span className="text-gray-900 dark:text-gray-100">{workOrder.styleConfig.collarType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">袖型</span>
                <span className="text-gray-900 dark:text-gray-100">{workOrder.styleConfig.sleeveType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">门襟</span>
                <span className="text-gray-900 dark:text-gray-100">{workOrder.styleConfig.placketType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">口袋</span>
                <span className="text-gray-900 dark:text-gray-100">{workOrder.styleConfig.pocketType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">纽扣</span>
                <span className="text-gray-900 dark:text-gray-100">{workOrder.styleConfig.buttonType}</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <Clock size={18} />
              创建时间
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {new Date(workOrder.createdAt).toLocaleString('zh-CN')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
