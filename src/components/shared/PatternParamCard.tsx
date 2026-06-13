import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PatternParamCardProps {
  name: string;
  value: number | string;
  unit?: string;
  description?: string;
  highlight?: boolean;
  className?: string;
}

export default function PatternParamCard({
  name,
  value,
  unit,
  description,
  highlight = false,
  className,
}: PatternParamCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border bg-gray-900 p-4 transition-colors',
        highlight
          ? 'border-[#C9A96E]/50 bg-[#C9A96E]/5'
          : 'border-gray-800 hover:border-gray-700',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-sm text-gray-400">{name}</span>
        {description && (
          <div className="group relative">
            <Info className="w-4 h-4 text-gray-600 cursor-help" />
            <div className="absolute right-0 top-6 z-10 w-48 rounded-md bg-gray-800 p-2 text-xs text-gray-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-lg">
              {description}
            </div>
          </div>
        )}
      </div>

      <div className="mt-2 flex items-baseline gap-1">
        <span
          className={cn(
            'text-xl font-semibold',
            highlight ? 'text-[#C9A96E]' : 'text-white'
          )}
        >
          {value}
        </span>
        {unit && <span className="text-sm text-gray-500">{unit}</span>}
      </div>
    </div>
  );
}
