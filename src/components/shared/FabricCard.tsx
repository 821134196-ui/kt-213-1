import { Card } from '@/components/ui/Card';
import { formatPrice } from '@/utils/helpers';
import type { Fabric } from '../../../shared/types';
import { cn } from '@/lib/utils';

interface FabricCardProps {
  fabric: Fabric;
  selected?: boolean;
  onSelect?: (fabric: Fabric) => void;
  className?: string;
}

export default function FabricCard({
  fabric,
  selected = false,
  onSelect,
  className,
}: FabricCardProps) {
  return (
    <Card
      className={cn(
        'overflow-hidden cursor-pointer transition-all duration-300',
        selected
          ? 'ring-2 ring-gold-500 border-gold-500'
          : 'hover:shadow-lg hover:-translate-y-1',
        className
      )}
      onClick={() => onSelect?.(fabric)}
    >
      <div className="aspect-square bg-ivory-100 relative overflow-hidden">
        {fabric.colorSwatches.length > 0 && (
          <div
            className="w-full h-full"
            style={{ backgroundColor: fabric.colorSwatches[0].hex }}
          />
        )}
        {fabric.thumbnail && (
          <img
            src={fabric.thumbnail}
            alt={fabric.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {!fabric.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white text-sm font-medium">暂时缺货</span>
          </div>
        )}
        {selected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        )}
      </div>
      <div className="p-3">
        <h4 className="font-medium text-charcoal-800 text-sm truncate">
          {fabric.name}
        </h4>
        <p className="text-xs text-charcoal-400 mt-1 truncate">
          {fabric.composition}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-gold-600 font-semibold text-sm">
            {formatPrice(fabric.pricePerMeter)}/米
          </span>
          <div className="flex -space-x-1">
            {fabric.colorSwatches.slice(0, 4).map((color, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded-full border-2 border-white"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {fabric.colorSwatches.length > 4 && (
              <div className="w-4 h-4 rounded-full bg-charcoal-100 border-2 border-white flex items-center justify-center">
                <span className="text-[8px] text-charcoal-500">
                  +{fabric.colorSwatches.length - 4}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
