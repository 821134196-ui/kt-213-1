import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface StyleOption {
  id: string;
  name: string;
  image?: string;
  price?: number;
  description?: string;
}

interface StyleOptionProps {
  title: string;
  options: StyleOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function StyleOptionSelector({
  title,
  options,
  value,
  onChange,
  className,
}: StyleOptionProps) {
  return (
    <div className={cn('space-y-3', className)}>
      <h4 className="text-sm font-medium text-charcoal-800">{title}</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {options.map((option) => {
          const isSelected = value === option.id;
          return (
            <div
              key={option.id}
              onClick={() => onChange(option.id)}
              className={cn(
                'relative cursor-pointer rounded-lg border-2 p-3 transition-all duration-200',
                'hover:border-gold-400 hover:shadow-sm',
                isSelected
                  ? 'border-gold-500 bg-gold-50'
                  : 'border-charcoal-200 bg-white'
              )}
            >
              {option.image && (
                <div className="aspect-square mb-2 rounded bg-ivory-100 overflow-hidden">
                  <img
                    src={option.image}
                    alt={option.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="text-center">
                <p
                  className={cn(
                    'text-sm font-medium',
                    isSelected ? 'text-charcoal-800' : 'text-charcoal-700'
                  )}
                >
                  {option.name}
                </p>
                {option.price !== undefined && option.price > 0 && (
                  <p className="text-xs text-gold-600 mt-0.5">
                    +¥{option.price}
                  </p>
                )}
              </div>
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
