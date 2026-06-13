import { useState, useEffect } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MeasurementInputProps {
  label: string;
  value: number | '';
  onChange: (value: number | '') => void;
  unit?: string;
  referenceValue?: number;
  abnormalThreshold?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export default function MeasurementInput({
  label,
  value,
  onChange,
  unit = 'cm',
  referenceValue,
  abnormalThreshold = 5,
  placeholder,
  disabled = false,
  className,
}: MeasurementInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isAbnormal, setIsAbnormal] = useState(false);

  useEffect(() => {
    if (value !== '' && referenceValue !== undefined) {
      const diff = Math.abs(Number(value) - referenceValue);
      setIsAbnormal(diff > abnormalThreshold);
    } else {
      setIsAbnormal(false);
    }
  }, [value, referenceValue, abnormalThreshold]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      onChange('');
    } else {
      const num = parseFloat(val);
      if (!isNaN(num) && num >= 0) {
        onChange(num);
      }
    }
  };

  const diffValue = value !== '' && referenceValue !== undefined
    ? Number(value) - referenceValue
    : null;

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-300">{label}</label>
        {isAbnormal && (
          <div className="flex items-center gap-1 text-xs text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>异常值</span>
          </div>
        )}
      </div>

      <div
        className={cn(
          'relative flex items-center rounded-lg border transition-colors',
          isFocused
            ? 'border-[#C9A96E] ring-2 ring-[#C9A96E]/20'
            : isAbnormal
            ? 'border-amber-500/50'
            : 'border-gray-700',
          disabled ? 'opacity-60 cursor-not-allowed' : 'hover:border-gray-600',
          'bg-gray-900'
        )}
      >
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full bg-transparent px-3 py-2 text-sm text-white placeholder-gray-600 outline-none',
            isAbnormal && 'text-amber-400'
          )}
        />
        <span className="pr-3 text-sm text-gray-500">{unit}</span>
      </div>

      {referenceValue !== undefined && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Info className="w-3.5 h-3.5" />
          <span>参考值: {referenceValue}{unit}</span>
          {diffValue !== null && diffValue !== 0 && (
            <span
              className={cn(
                'font-medium',
                diffValue > 0 ? 'text-green-500' : 'text-red-500'
              )}
            >
              ({diffValue > 0 ? '+' : ''}{diffValue.toFixed(1)})
            </span>
          )}
        </div>
      )}
    </div>
  );
}
