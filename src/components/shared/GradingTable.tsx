import { cn } from '@/lib/utils';

interface GradingTableProps {
  dimensions: {
    name: string;
    key: string;
    baseValue: number;
    increments: Record<string, number>;
  }[];
  sizes?: string[];
  className?: string;
}

const defaultSizes = ['S', 'M', 'L', 'XL', 'XXL'];

export default function GradingTable({
  dimensions,
  sizes = defaultSizes,
  className,
}: GradingTableProps) {
  const sizeIndex = {
    S: -2,
    M: -1,
    L: 0,
    XL: 1,
    XXL: 2,
  };

  const calculateSize = (
    baseValue: number,
    increments: Record<string, number>,
    size: string
  ) => {
    const idx = sizeIndex[size as keyof typeof sizeIndex] ?? 0;
    let value = baseValue;

    if (idx > 0) {
      for (let i = 0; i < idx; i++) {
        value += increments['up'] || increments['default'] || 0;
      }
    } else if (idx < 0) {
      for (let i = 0; i < Math.abs(idx); i++) {
        value -= increments['down'] || increments['default'] || 0;
      }
    }

    return value.toFixed(1);
  };

  return (
    <div className={cn('rounded-lg border border-gray-800 bg-gray-900 overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 bg-gray-900/50">
              <th className="px-4 py-3 text-left font-medium text-gray-400">
                尺寸部位
              </th>
              {sizes.map((size) => (
                <th
                  key={size}
                  className={cn(
                    'px-4 py-3 text-center font-medium',
                    size === 'L'
                      ? 'text-[#C9A96E] bg-[#C9A96E]/5'
                      : 'text-gray-400'
                  )}
                >
                  {size}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dimensions.map((dim, index) => (
              <tr
                key={dim.key}
                className={cn(
                  'border-b border-gray-800/50 last:border-b-0',
                  index % 2 === 0 ? 'bg-gray-950/30' : 'bg-transparent'
                )}
              >
                <td className="px-4 py-3 text-gray-300 font-medium">
                  {dim.name}
                </td>
                {sizes.map((size) => (
                  <td
                    key={size}
                    className={cn(
                      'px-4 py-3 text-center',
                      size === 'L'
                        ? 'text-[#C9A96E] font-semibold bg-[#C9A96E]/5'
                        : 'text-gray-400'
                    )}
                  >
                    {calculateSize(dim.baseValue, dim.increments, size)}
                    <span className="text-xs text-gray-600 ml-0.5">cm</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
