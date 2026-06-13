import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Layers,
  User,
  Calendar,
  ChevronRight,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type PatternStatus = 'draft' | 'pending' | 'approved' | 'rejected';

interface PatternItem {
  id: string;
  orderNo: string;
  customerName: string;
  styleType: string;
  version: number;
  status: PatternStatus;
  createdAt: string;
  updatedAt: string;
}

const statusConfig: Record<PatternStatus, { label: string; color: string; icon: React.ReactNode }> = {
  draft: {
    label: '草稿',
    color: 'bg-gray-500/10 text-gray-400',
    icon: <Clock className="w-4 h-4" />,
  },
  pending: {
    label: '待审核',
    color: 'bg-amber-500/10 text-amber-400',
    icon: <Clock className="w-4 h-4" />,
  },
  approved: {
    label: '已通过',
    color: 'bg-green-500/10 text-green-400',
    icon: <CheckCircle className="w-4 h-4" />,
  },
  rejected: {
    label: '已拒绝',
    color: 'bg-red-500/10 text-red-400',
    icon: <XCircle className="w-4 h-4" />,
  },
};

const mockPatterns: PatternItem[] = [
  {
    id: '1',
    orderNo: 'ORD20240115001',
    customerName: '王先生',
    styleType: 'suit',
    version: 2,
    status: 'pending',
    createdAt: '2024-01-15 14:30',
    updatedAt: '2024-01-15 16:20',
  },
  {
    id: '2',
    orderNo: 'ORD20240114002',
    customerName: '李女士',
    styleType: 'shirt',
    version: 1,
    status: 'approved',
    createdAt: '2024-01-14 10:15',
    updatedAt: '2024-01-14 15:00',
  },
  {
    id: '3',
    orderNo: 'ORD20240113003',
    customerName: '张先生',
    styleType: 'suit',
    version: 3,
    status: 'rejected',
    createdAt: '2024-01-13 09:00',
    updatedAt: '2024-01-14 11:30',
  },
  {
    id: '4',
    orderNo: 'ORD20240112004',
    customerName: '陈先生',
    styleType: 'suit',
    version: 1,
    status: 'draft',
    createdAt: '2024-01-12 16:45',
    updatedAt: '2024-01-12 17:30',
  },
  {
    id: '5',
    orderNo: 'ORD20240111005',
    customerName: '刘先生',
    styleType: 'shirt',
    version: 2,
    status: 'approved',
    createdAt: '2024-01-11 08:30',
    updatedAt: '2024-01-11 14:20',
  },
  {
    id: '6',
    orderNo: 'ORD20240110006',
    customerName: '赵女士',
    styleType: 'suit',
    version: 1,
    status: 'pending',
    createdAt: '2024-01-10 13:15',
    updatedAt: '2024-01-10 15:00',
  },
];

const statusFilters: { value: PatternStatus | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待审核' },
  { value: 'approved', label: '已通过' },
  { value: 'rejected', label: '已拒绝' },
  { value: 'draft', label: '草稿' },
];

const styleFilters = [
  { value: 'all', label: '全部款式' },
  { value: 'suit', label: '西装' },
  { value: 'shirt', label: '衬衫' },
];

function PatternCard({ pattern, onClick }: { pattern: PatternItem; onClick: () => void }) {
  const status = statusConfig[pattern.status];

  return (
    <div
      onClick={onClick}
      className="group rounded-xl border border-gray-800 bg-gray-900 p-5 hover:border-gray-700 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center">
            <Layers className="w-6 h-6 text-[#C9A96E]" />
          </div>
          <div>
            <p className="font-semibold text-white">{pattern.orderNo}</p>
            <p className="text-sm text-gray-500">{pattern.customerName}</p>
          </div>
        </div>
        <div className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium', status.color)}>
          {status.icon}
          {status.label}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-xs text-gray-500">款式类型</p>
          <p className="text-sm text-gray-300 mt-0.5">
            {pattern.styleType === 'suit' ? '西装' : '衬衫'}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">版本号</p>
          <p className="text-sm text-gray-300 mt-0.5">v{pattern.version}.0</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-800">
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Calendar className="w-3.5 h-3.5" />
          <span>更新于 {pattern.updatedAt}</span>
        </div>
        <div className="flex items-center gap-1 text-[#C9A96E] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          <Eye className="w-4 h-4" />
          查看详情
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

export default function PatternList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<PatternStatus | 'all'>('all');
  const [styleFilter, setStyleFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredPatterns = mockPatterns.filter((pattern) => {
    const matchesSearch =
      pattern.orderNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pattern.customerName.includes(searchQuery);

    const matchesStatus = statusFilter === 'all' || pattern.status === statusFilter;
    const matchesStyle = styleFilter === 'all' || pattern.styleType === styleFilter;

    return matchesSearch && matchesStatus && matchesStyle;
  });

  const statusCounts = {
    all: mockPatterns.length,
    pending: mockPatterns.filter((p) => p.status === 'pending').length,
    approved: mockPatterns.filter((p) => p.status === 'approved').length,
    rejected: mockPatterns.filter((p) => p.status === 'rejected').length,
    draft: mockPatterns.filter((p) => p.status === 'draft').length,
  };

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">版型管理</h1>
          <p className="text-gray-500 mt-1">管理和审核生成的版型</p>
        </div>
      </div>

      {/* 搜索和筛选 */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索订单号或客户名..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-900 border border-gray-800 rounded-lg text-white placeholder-gray-600 outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20 transition-colors"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-colors',
              showFilters
                ? 'border-[#C9A96E] bg-[#C9A96E]/10 text-[#C9A96E]'
                : 'border-gray-700 text-gray-300 hover:bg-gray-800'
            )}
          >
            <Filter className="w-4 h-4" />
            筛选
          </button>
        </div>

        {/* 状态筛选标签 */}
        <div className="flex items-center gap-2 flex-wrap">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setStatusFilter(filter.value)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                statusFilter === filter.value
                  ? 'bg-[#C9A96E] text-[#1C1C1E]'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
              )}
            >
              {filter.label}
              <span className="ml-1.5 text-xs opacity-70">
                ({statusCounts[filter.value as keyof typeof statusCounts]})
              </span>
            </button>
          ))}
        </div>

        {showFilters && (
          <div className="p-4 rounded-xl bg-gray-900 border border-gray-800">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-400">款式类型:</label>
                <select
                  value={styleFilter}
                  onChange={(e) => setStyleFilter(e.target.value)}
                  className="px-3 py-1.5 bg-gray-950 border border-gray-700 rounded-lg text-white text-sm outline-none focus:border-[#C9A96E] transition-colors"
                >
                  {styleFilters.map((filter) => (
                    <option key={filter.value} value={filter.value}>
                      {filter.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 版型列表 */}
      {filteredPatterns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPatterns.map((pattern) => (
            <PatternCard
              key={pattern.id}
              pattern={pattern}
              onClick={() => navigate(`/tailor/patterns/${pattern.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
          <Layers className="w-16 h-16 mb-4 opacity-30" />
          <p className="text-lg font-medium">暂无版型数据</p>
          <p className="text-sm mt-1">调整筛选条件或搜索关键词重试</p>
        </div>
      )}

      {/* 统计信息 */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>共 {filteredPatterns.length} 条记录</span>
      </div>
    </div>
  );
}
