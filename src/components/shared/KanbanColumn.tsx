import WorkOrderCard from './WorkOrderCard'
import type { WorkOrder } from '../../../shared/types'

interface KanbanColumnProps {
  title: string
  count?: number
  workOrders: WorkOrder[]
  onCardClick?: (workOrder: WorkOrder) => void
  color?: 'blue' | 'green' | 'amber' | 'purple'
}

const colorMap = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  amber: 'bg-amber-500',
  purple: 'bg-purple-500',
}

export default function KanbanColumn({
  title,
  count,
  workOrders,
  onCardClick,
  color = 'blue',
}: KanbanColumnProps) {
  const dotColor = colorMap[color]

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-zinc-900 rounded-xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-zinc-800">
        <div className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
        <h3 className="font-medium text-gray-900 dark:text-gray-100">{title}</h3>
        <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-gray-200 dark:bg-zinc-700 text-gray-600 dark:text-gray-300 rounded-full">
          {count ?? workOrders.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {workOrders.length === 0 ? (
          <div className="text-center py-8 text-gray-400 dark:text-gray-500 text-sm">
            暂无工单
          </div>
        ) : (
          workOrders.map((workOrder) => (
            <WorkOrderCard
              key={workOrder.id}
              id={workOrder.id}
              orderNo={workOrder.orderNo}
              customerName={workOrder.customerName}
              styleType={workOrder.styleType}
              priority={workOrder.priority}
              dueDate={workOrder.dueDate}
              currentStation={workOrder.currentStation}
              onClick={() => onCardClick?.(workOrder)}
            />
          ))
        )}
      </div>
    </div>
  )
}
