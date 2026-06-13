import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface Step {
  label: string;
  description?: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export default function StepIndicator({
  steps,
  currentStep,
  className,
}: StepIndicatorProps) {
  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-start justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <div
              key={index}
              className={cn(
                'flex flex-col items-center relative',
                index === 0 ? 'flex-1 items-start' : '',
                index === steps.length - 1 ? 'flex-1 items-end' : '',
                index !== 0 && index !== steps.length - 1 ? 'flex-1' : ''
              )}
            >
              {index !== 0 && (
                <div
                  className={cn(
                    'absolute top-4 h-0.5 -translate-y-1/2',
                    index === 1 ? 'left-1/2 right-0' : 'left-0 right-0',
                    index === steps.length - 1 ? 'left-0 right-1/2' : '',
                    isCompleted ? 'bg-gold-500' : 'bg-charcoal-200'
                  )}
                  style={{ width: 'calc(100% - 2rem)' }}
                />
              )}

              <div
                className={cn(
                  'relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300',
                  isCompleted
                    ? 'bg-gold-500 text-white'
                    : isCurrent
                    ? 'bg-charcoal-800 text-gold-500 ring-4 ring-gold-100'
                    : 'bg-charcoal-100 text-charcoal-400'
                )}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>

              <div className="mt-2 text-center">
                <p
                  className={cn(
                    'text-sm font-medium',
                    isCurrent
                      ? 'text-charcoal-800'
                      : isCompleted
                      ? 'text-charcoal-600'
                      : 'text-charcoal-400'
                  )}
                >
                  {step.label}
                </p>
                {step.description && (
                  <p className="text-xs text-charcoal-400 mt-0.5">
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
