import Badge from '@/components/ui/Badge';
import { getStatusText, getStatusColor } from '@/utils/helpers';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  type?: 'order' | 'workorder';
  size?: 'sm' | 'md';
  className?: string;
}

export default function StatusBadge({
  status,
  type = 'order',
  size = 'md',
  className,
}: StatusBadgeProps) {
  const statusText = getStatusText(status);
  const colorClass = getStatusColor(status);

  return (
    <Badge size={size} className={cn(colorClass, className)}>
      {statusText}
    </Badge>
  );
}
