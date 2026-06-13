import { cn } from '@/lib/utils'

import type { WorkOrderPriority } from '../../../shared/types'

interface WorkOrderCardProps {
  id: string
  orderNo: string
  customerName: string
  styleType: string
  priority: 'normal' | 'urgent' | 'overdue'
  dueDate: string
  currentStation: string
  onClick?: () => void
}

const priorityMap = {
  normal: { label: '普通', className: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300' },
  urgent: { label: '紧急', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  overdue: { label: '逾期', className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
}

const styleTypeMap: Record<string, string> = {
  suit: '西装',
  shirt: '衬衫',
}

export default function WorkOrderCard({
  orderNo,
  customerName,
  styleType,
  priority,
  dueDate,
  currentStation,
  onClick,
}: WorkOrderCardProps) {
  const priorityInfo = priorityMap[priority]
  const isOverdue = priority === 'overdue'

  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white dark:bg-zinc-800 rounded-lg p-4 shadow-sm border cursor-pointer transition-all hover:shadow-md',
        isOverdue ? 'border-red-300 dark:border-red-700' : 'border-gray-200 dark:border-zinc-700'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="font-medium text-sm text-gray-900 dark:text-gray-100">{orderNo}</span>
        <span className={cn('px-2 py-0.5 rounded text-xs font-medium', priorityInfo.className)}>
          {priorityInfo.label}
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          <span className="text-gray-400 dark:text-gray-500">客户：</span>
          {customerName}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          <span className="text-gray-400 dark:text-gray-500">款式：</span>
          {styleTypeMap[styleType] || styleType}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          <span className="text-gray-400 dark:text-gray-500">工序：</span>
          {currentStation}
        </p>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-zinc-700">
        <p className={cn('text-xs', isOverdue ? 'text-red-500' : 'text-gray-400 dark:text-gray-500')}>
          截止：{dueDate}
        </p>
      </div>
    </div>
  )
}
