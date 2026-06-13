import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QCItem {
  name: string
  passed: boolean | null
  note?: string
}

interface QCFormProps {
  items?: QCItem[]
  onSubmit?: (items: QCItem[]) => void
  loading?: boolean
}

const defaultItems: QCItem[] = [
  { name: '尺寸', passed: null, note: '' },
  { name: '缝线', passed: null, note: '' },
  { name: '面料', passed: null, note: '' },
  { name: '整体', passed: null, note: '' },
]

export default function QCForm({ items = defaultItems, onSubmit, loading }: QCFormProps) {
  const [qcItems, setQcItems] = useState<QCItem[]>(items)

  const handlePassChange = (index: number, passed: boolean) => {
    setQcItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, passed } : item))
    )
  }

  const handleNoteChange = (index: number, note: string) => {
    setQcItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, note } : item))
    )
  }

  const allPassed = qcItems.every((item) => item.passed === true)
  const anyFailed = qcItems.some((item) => item.passed === false)

  const handleSubmit = () => {
    onSubmit?.(qcItems)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {qcItems.map((item, index) => (
          <div
            key={item.name}
            className="bg-gray-50 dark:bg-zinc-900 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {item.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePassChange(index, true)}
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                    item.passed === true
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 dark:bg-zinc-700 text-gray-500 hover:bg-green-100 dark:hover:bg-green-900/30'
                  )}
                >
                  <Check size={16} />
                </button>
                <button
                  onClick={() => handlePassChange(index, false)}
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                    item.passed === false
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-200 dark:bg-zinc-700 text-gray-500 hover:bg-red-100 dark:hover:bg-red-900/30'
                  )}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <input
              type="text"
              placeholder="备注..."
              value={item.note || ''}
              onChange={(e) => handleNoteChange(index, e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:text-gray-100"
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-zinc-700">
        <div className="text-sm">
          {allPassed && (
            <span className="text-green-600 dark:text-green-400">全部通过</span>
          )}
          {anyFailed && (
            <span className="text-red-600 dark:text-red-400">存在不合格项</span>
          )}
          {!allPassed && !anyFailed && (
            <span className="text-gray-400">请完成所有质检项</span>
          )}
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading || (!allPassed && !anyFailed)}
          className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '提交中...' : '提交质检'}
        </button>
      </div>
    </div>
  )
}
