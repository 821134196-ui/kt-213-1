import { cn } from '@/lib/utils'

interface TimelineEvent {
  id: string
  title: string
  description?: string
  timestamp: string
  status: 'completed' | 'current' | 'pending'
}

interface TimelineProps {
  events: TimelineEvent[]
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200 dark:bg-zinc-700" />

      <div className="space-y-6">
        {events.map((event, index) => (
          <div key={event.id} className="relative flex gap-4">
            <div
              className={cn(
                'relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                event.status === 'completed' && 'bg-green-500',
                event.status === 'current' && 'bg-amber-500 ring-4 ring-amber-200 dark:ring-amber-900/50',
                event.status === 'pending' && 'bg-gray-200 dark:bg-zinc-700'
              )}
            >
              {event.status === 'completed' && (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
              {event.status === 'current' && (
                <div className="w-2 h-2 bg-white rounded-full" />
              )}
              {event.status === 'pending' && (
                <span className="text-xs text-gray-400">{index + 1}</span>
              )}
            </div>

            <div className="flex-1 pb-1">
              <div className="flex items-baseline justify-between">
                <h4
                  className={cn(
                    'font-medium',
                    event.status === 'pending'
                      ? 'text-gray-400 dark:text-gray-500'
                      : 'text-gray-900 dark:text-gray-100'
                  )}
                >
                  {event.title}
                </h4>
                <span className="text-xs text-gray-400">{event.timestamp}</span>
              </div>
              {event.description && (
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {event.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
