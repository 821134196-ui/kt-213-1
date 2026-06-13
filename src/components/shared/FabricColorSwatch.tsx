import { cn } from '@/lib/utils'
import type { FabricColorSwatch as FabricColorSwatchType } from '../../../shared/types'

interface FabricColorSwatchProps {
  swatch: FabricColorSwatchType
  size?: 'sm' | 'md' | 'lg'
  selected?: boolean
  onClick?: () => void
  showName?: boolean
}

const sizeMap = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
}

export default function FabricColorSwatch({
  swatch,
  size = 'md',
  selected = false,
  onClick,
  showName = false,
}: FabricColorSwatchProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-1 cursor-pointer',
        onClick && 'hover:opacity-80 transition-opacity'
      )}
    >
      <div
        className={cn(
          'rounded-full border-2 transition-all',
          sizeMap[size],
          selected
            ? 'border-amber-500 ring-2 ring-amber-200 dark:ring-amber-900/50'
            : 'border-gray-200 dark:border-zinc-700'
        )}
        style={{ backgroundColor: swatch.hex }}
      />
      {showName && (
        <span className="text-xs text-gray-500 dark:text-gray-400">{swatch.name}</span>
      )}
    </div>
  )
}
