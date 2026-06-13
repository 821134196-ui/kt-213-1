import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Ruler,
  Layers,
  CheckCircle,
  Clock,
  ChevronRight,
  Plus,
  User,
  Calendar,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  GitCompare,
} from 'lucide-react';
import { useTailorStore } from '@/stores/tailorStore';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  trend?: 'up' | 'down';
  trendValue?: string;
}

function StatCard({ title, value, icon, color, trend, trendValue }: StatCardProps) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
          {trend && trendValue && (
            <div className="mt-2 flex items-center gap-1 text-xs">
              {trend === 'up' ? (
                <TrendingUp className="w-3.5 h-3.5 text-green-500" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-red-500" />
              )}
              <span
                className={cn(
                  trend === 'up' ? 'text-green-500' : 'text-red-500'
                )}
              >
                {trendValue}
              </span>
              <span className="text-gray-600">较昨日</span>
            </div>
          )}
        </div>
        <div
          className={cn(
            'w-12 h-12 rounded-lg flex items-center justify-center',
            color
          )}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

interface TaskItemProps {
  id: string;
  orderNo: string;
  customerName: string;
  styleType: string;
  priority: 'normal' | 'urgent';
  dueDate: string;
  type: 'measurement' | 'pattern' | 'review';
  onClick: () => void;
}

function TaskItem({
  orderNo,
  customerName,
  styleType,
  priority,
  dueDate,
  type,
  onClick,
}: TaskItemProps) {
  const typeLabels = {
    measurement: '待量体',
    pattern: '待生成版型',
    review: '待审核',
  };

  const typeColors = {
    measurement: 'bg-blue-500/10 text-blue-400',
    pattern: 'bg-[#C9A96E]/10 text-[#C9A96E]',
    review: 'bg-purple-500/10 text-purple-400',
  };

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 hover:bg-gray-900/80 transition-all text-left group"
    >
      <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
        <User className="w-5 h-5 text-gray-400" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium text-white truncate">{customerName}</p>
          {priority === 'urgent' && (
            <span className="px-1.5 py-0.5 text-xs font-medium bg-red-500/10 text-red-400 rounded">
              加急
            </span>
          )}
        </div>
        <p className="text-sm text-gray-500 mt-0.5">
          订单号: {orderNo} · {styleType === 'suit' ? '西装' : '衬衫'}
        </p>
        <div className="flex items-center gap-3 mt-2">
          <span
            className={cn(
              'px-2 py-0.5 text-xs rounded',
              typeColors[type]
            )}
          >
            {typeLabels[type]}
          </span>
          <span className="text-xs text-gray-500 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {dueDate}
          </span>
        </div>
      </div>

      <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-gray-400 flex-shrink-0 transition-colors" />
    </button>
  );
}

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color?: string;
}

function QuickAction({ icon, label, onClick, color = 'text-[#C9A96E]' }: QuickActionProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-700 hover:bg-gray-900/80 transition-all group"
    >
      <div className={cn('w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition-colors', color)}>
        {icon}
      </div>
      <span className="text-sm text-gray-300">{label}</span>
    </button>
  );
}

interface RecentRecordProps {
  id: string;
  customerName: string;
  date: string;
  styleType: string;
  status: 'completed' | 'pending';
  onClick: () => void;
}

function RecentRecord({
  customerName,
  date,
  styleType,
  status,
  onClick,
}: RecentRecordProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-800/50 transition-colors text-left"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
          <User className="w-4 h-4 text-gray-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{customerName}</p>
          <p className="text-xs text-gray-500">
            {date} · {styleType === 'suit' ? '西装' : '衬衫'}
          </p>
        </div>
      </div>
      <span
        className={cn(
          'px-2 py-0.5 text-xs rounded',
          status === 'completed'
            ? 'bg-green-500/10 text-green-400'
            : 'bg-gray-700 text-gray-400'
        )}
      >
        {status === 'completed' ? '已完成' : '进行中'}
      </span>
    </button>
  );
}

const mockTasks: TaskItemProps[] = [
  {
    id: '1',
    orderNo: 'ORD20240115001',
    customerName: '王先生',
    styleType: 'suit',
    priority: 'urgent',
    dueDate: '2024-01-18',
    type: 'measurement',
    onClick: () => {},
  },
  {
    id: '2',
    orderNo: 'ORD20240115002',
    customerName: '李女士',
    styleType: 'shirt',
    priority: 'normal',
    dueDate: '2024-01-20',
    type: 'pattern',
    onClick: () => {},
  },
  {
    id: '3',
    orderNo: 'ORD20240114003',
    customerName: '张先生',
    styleType: 'suit',
    priority: 'normal',
    dueDate: '2024-01-19',
    type: 'review',
    onClick: () => {},
  },
  {
    id: '4',
    orderNo: 'ORD20240114004',
    customerName: '陈先生',
    styleType: 'suit',
    priority: 'normal',
    dueDate: '2024-01-21',
    type: 'measurement',
    onClick: () => {},
  },
];

const mockRecentRecords: RecentRecordProps[] = [
  {
    id: '1',
    customerName: '刘先生',
    date: '2024-01-15',
    styleType: 'suit',
    status: 'completed',
    onClick: () => {},
  },
  {
    id: '2',
    customerName: '赵女士',
    date: '2024-01-14',
    styleType: 'shirt',
    status: 'completed',
    onClick: () => {},
  },
  {
    id: '3',
    customerName: '孙先生',
    date: '2024-01-14',
    styleType: 'suit',
    status: 'completed',
    onClick: () => {},
  },
  {
    id: '4',
    customerName: '周先生',
    date: '2024-01-13',
    styleType: 'shirt',
    status: 'completed',
    onClick: () => {},
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { stats, setStats } = useTailorStore();

  useEffect(() => {
    setStats({
      pendingMeasurement: 12,
      pendingPattern: 8,
      pendingReview: 5,
      todayCompleted: 6,
    });
  }, [setStats]);

  return (
    <div className="space-y-6">
      {/* 欢迎语 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">你好，张师傅 👋</h1>
          <p className="text-gray-400 mt-1">今天有 {stats.pendingMeasurement} 位客户等待量体</p>
        </div>
        <button
          onClick={() => navigate('/tailor/measurement/new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#C9A96E] hover:bg-[#d4b87a] text-[#1C1C1E] font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          新建量体
        </button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="待量体"
          value={stats.pendingMeasurement}
          icon={<Ruler className="w-6 h-6 text-blue-400" />}
          color="bg-blue-500/10"
          trend="up"
          trendValue="+2"
        />
        <StatCard
          title="待生成版型"
          value={stats.pendingPattern}
          icon={<Layers className="w-6 h-6 text-[#C9A96E]" />}
          color="bg-[#C9A96E]/10"
          trend="down"
          trendValue="-1"
        />
        <StatCard
          title="待审核"
          value={stats.pendingReview}
          icon={<CheckCircle className="w-6 h-6 text-purple-400" />}
          color="bg-purple-500/10"
        />
        <StatCard
          title="今日完成"
          value={stats.todayCompleted}
          icon={<Clock className="w-6 h-6 text-green-400" />}
          color="bg-green-500/10"
          trend="up"
          trendValue="+3"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 待办任务列表 */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">待办任务</h2>
            <button
              onClick={() => navigate('/tailor/measurement')}
              className="text-sm text-[#C9A96E] hover:text-[#d4b87a] flex items-center gap-1 transition-colors"
            >
              查看全部
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {mockTasks.map((task) => (
              <TaskItem
                key={task.id}
                {...task}
                onClick={() => {
                  if (task.type === 'measurement') {
                    navigate(`/tailor/measurement/${task.id}`);
                  } else if (task.type === 'pattern' || task.type === 'review') {
                    navigate(`/tailor/patterns/${task.id}`);
                  }
                }}
              />
            ))}
          </div>
        </div>

        {/* 右侧栏 */}
        <div className="space-y-6">
          {/* 快捷入口 */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">快捷入口</h2>
            <div className="grid grid-cols-2 gap-3">
              <QuickAction
                icon={<Ruler className="w-5 h-5" />}
                label="量体录入"
                onClick={() => navigate('/tailor/measurement/new')}
              />
              <QuickAction
                icon={<Layers className="w-5 h-5" />}
                label="版型管理"
                onClick={() => navigate('/tailor/patterns')}
              />
              <QuickAction
                icon={<GitCompare className="w-5 h-5" />}
                label="历史对比"
                onClick={() => navigate('/tailor/history')}
              />
              <QuickAction
                icon={<Calendar className="w-5 h-5" />}
                label="预约管理"
                onClick={() => {}}
              />
            </div>
          </div>

          {/* 最近量体记录 */}
          <div className="rounded-xl border border-gray-800 bg-gray-900">
            <div className="p-4 border-b border-gray-800">
              <h2 className="font-semibold text-white">最近量体</h2>
            </div>
            <div className="p-2">
              {mockRecentRecords.map((record) => (
                <RecentRecord
                  key={record.id}
                  {...record}
                  onClick={() => navigate(`/tailor/history`)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
