import { cn } from '@/lib/utils';
import { useState, ReactNode, Children, isValidElement, cloneElement } from 'react';

interface TabsProps {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
  className?: string;
}

interface TabsListProps {
  children: ReactNode;
  className?: string;
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
  className?: string;
}

const TabsContext = ({
  value,
  onValueChange,
}: {
  value: string;
  onValueChange: (value: string) => void;
}) => {
  return { value, onValueChange };
};

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  children,
  className,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  const handleValueChange = (newValue: string) => {
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  const context = TabsContext({
    value: currentValue,
    onValueChange: handleValueChange,
  });

  return (
    <div className={cn('w-full', className)} data-context={JSON.stringify(context)}>
      {children}
    </div>
  );
}

export function TabsList({ children, className }: TabsListProps) {
  return (
    <div
      className={cn(
        'flex border-b border-charcoal-200 gap-1',
        className
      )}
      role="tablist"
    >
      {children}
    </div>
  );
}

export function TabsTrigger({
  value,
  children,
  className,
  disabled = false,
}: TabsTriggerProps) {
  return (
    <button
      role="tab"
      disabled={disabled}
      data-value={value}
      className={cn(
        'px-4 py-2.5 text-sm font-medium transition-all duration-200',
        'border-b-2 -mb-px',
        'text-charcoal-400 border-transparent',
        'hover:text-charcoal-600',
        'data-[active=true]:text-charcoal-800 data-[active=true]:border-gold-500',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className }: TabsContentProps) {
  return (
    <div
      role="tabpanel"
      data-value={value}
      className={cn('mt-4', className)}
    >
      {children}
    </div>
  );
}

// 简化版 Tabs，使用更直观的方式
interface SimpleTab {
  key: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

interface SimpleTabsProps {
  tabs: SimpleTab[];
  defaultActiveKey?: string;
  activeKey?: string;
  onChange?: (key: string) => void;
  className?: string;
  tabClassName?: string;
}

export function SimpleTabs({
  tabs,
  defaultActiveKey,
  activeKey,
  onChange,
  className,
  tabClassName,
}: SimpleTabsProps) {
  const [internalKey, setInternalKey] = useState(
    defaultActiveKey || tabs[0]?.key || ''
  );
  const currentKey = activeKey !== undefined ? activeKey : internalKey;

  const handleTabClick = (key: string) => {
    if (activeKey === undefined) {
      setInternalKey(key);
    }
    onChange?.(key);
  };

  const activeTab = tabs.find((tab) => tab.key === currentKey);

  return (
    <div className={cn('w-full', className)}>
      <div className="flex border-b border-charcoal-200 gap-1" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={currentKey === tab.key}
            disabled={tab.disabled}
            onClick={() => !tab.disabled && handleTabClick(tab.key)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium transition-all duration-200',
              'border-b-2 -mb-px',
              currentKey === tab.key
                ? 'text-charcoal-800 border-gold-500'
                : 'text-charcoal-400 border-transparent hover:text-charcoal-600',
              tab.disabled && 'opacity-50 cursor-not-allowed',
              tabClassName
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4">{activeTab?.content}</div>
    </div>
  );
}

export default Tabs;
