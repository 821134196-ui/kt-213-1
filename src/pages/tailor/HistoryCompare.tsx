import { useState } from 'react';
import {
  Search,
  User,
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronDown,
  ChevronUp,
  BarChart3,
  ArrowLeftRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MeasurementRecord {
  id: string;
  date: string;
  styleType: string;
  measurements: Record<string, number>;
}

interface Customer {
  id: string;
  name: string;
  phone: string;
  lastVisit: string;
  totalVisits: number;
}

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: '王先生',
    phone: '138****8888',
    lastVisit: '2024-01-15',
    totalVisits: 5,
  },
  {
    id: '2',
    name: '李女士',
    phone: '139****9999',
    lastVisit: '2024-01-10',
    totalVisits: 3,
  },
  {
    id: '3',
    name: '张先生',
    phone: '137****7777',
    lastVisit: '2024-01-08',
    totalVisits: 8,
  },
  {
    id: '4',
    name: '陈先生',
    phone: '136****6666',
    lastVisit: '2024-01-05',
    totalVisits: 2,
  },
];

const mockRecords: MeasurementRecord[] = [
  {
    id: '1',
    date: '2024-01-15',
    styleType: 'suit',
    measurements: {
      neckCircumference: 38.5,
      shoulderWidth: 44.5,
      chestCircumference: 98,
      bellyCircumference: 92,
      waistCircumference: 86,
      backLength: 43.5,
      armLength: 59,
      hipCircumference: 96,
      thighCircumference: 57,
      outseamLength: 103,
    },
  },
  {
    id: '2',
    date: '2023-10-20',
    styleType: 'suit',
    measurements: {
      neckCircumference: 38,
      shoulderWidth: 44,
      chestCircumference: 96,
      bellyCircumference: 90,
      waistCircumference: 84,
      backLength: 43,
      armLength: 58.5,
      hipCircumference: 94,
      thighCircumference: 56,
      outseamLength: 102,
    },
  },
  {
    id: '3',
    date: '2023-06-15',
    styleType: 'shirt',
    measurements: {
      neckCircumference: 37.5,
      shoulderWidth: 43.5,
      chestCircumference: 95,
      bellyCircumference: 89,
      waistCircumference: 83,
      backLength: 42.5,
      armLength: 58,
      hipCircumference: 93,
      thighCircumference: 55,
      outseamLength: 101.5,
    },
  },
  {
    id: '4',
    date: '2023-01-20',
    styleType: 'suit',
    measurements: {
      neckCircumference: 37,
      shoulderWidth: 43,
      chestCircumference: 94,
      bellyCircumference: 88,
      waistCircumference: 82,
      backLength: 42,
      armLength: 57.5,
      hipCircumference: 92,
      thighCircumference: 54.5,
      outseamLength: 101,
    },
  },
];

const measurementLabels: Record<string, string> = {
  neckCircumference: '领围',
  shoulderWidth: '肩宽',
  chestCircumference: '胸围',
  bellyCircumference: '腹围',
  waistCircumference: '腰围',
  backLength: '背长',
  armLength: '袖长',
  hipCircumference: '臀围',
  thighCircumference: '大腿围',
  outseamLength: '外长',
};

const measurementGroups = [
  {
    name: '上装关键尺寸',
    items: ['neckCircumference', 'shoulderWidth', 'chestCircumference', 'bellyCircumference', 'waistCircumference', 'backLength', 'armLength'],
  },
  {
    name: '下装关键尺寸',
    items: ['hipCircumference', 'thighCircumference', 'outseamLength'],
  },
];

function SimpleLineChart({
  data,
  labels,
  height = 200,
}: {
  data: number[];
  labels: string[];
  height?: number;
}) {
  const width = 100;
  const padding = 10;
  const min = Math.min(...data) * 0.95;
  const max = Math.max(...data) * 1.05;
  const range = max - min;

  const points = data.map((value, index) => {
    const x = padding + (index / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return { x, y, value };
  });

  const pathD = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');

  return (
    <div className="relative w-full" style={{ height }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        {/* 网格线 */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
          <line
            key={ratio}
            x1={padding}
            y1={padding + ratio * (height - padding * 2)}
            x2={width - padding}
            y2={padding + ratio * (height - padding * 2)}
            stroke="#374151"
            strokeWidth="0.3"
            strokeDasharray="2 2"
          />
        ))}

        {/* 折线 */}
        <path
          d={pathD}
          fill="none"
          stroke="#C9A96E"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 数据点 */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="2" fill="#C9A96E" />
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill="none"
              stroke="#C9A96E"
              strokeWidth="0.5"
              opacity="0.3"
            />
          </g>
        ))}
      </svg>

      {/* X轴标签 */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 px-2">
        {labels.map((label, i) => (
          <span key={i}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export default function HistoryCompare() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(mockCustomers[0]);
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [recordA, setRecordA] = useState(mockRecords[1]);
  const [recordB, setRecordB] = useState(mockRecords[0]);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['上装关键尺寸', '下装关键尺寸']);

  const filteredCustomers = mockCustomers.filter(
    (c) =>
      c.name.includes(searchQuery) ||
      c.phone.includes(searchQuery)
  );

  const toggleGroup = (name: string) => {
    setExpandedGroups((prev) =>
      prev.includes(name) ? prev.filter((g) => g !== name) : [...prev, name]
    );
  };

  const getDiff = (key: string) => {
    const valA = recordA.measurements[key] || 0;
    const valB = recordB.measurements[key] || 0;
    return valB - valA;
  };

  const getDiffPercent = (key: string) => {
    const valA = recordA.measurements[key] || 1;
    const diff = getDiff(key);
    return ((diff / valA) * 100).toFixed(1);
  };

  const swapRecords = () => {
    const temp = recordA;
    setRecordA(recordB);
    setRecordB(temp);
  };

  const chartData = mockRecords
    .slice()
    .reverse()
    .map((r) => r.measurements.chestCircumference);
  const chartLabels = mockRecords
    .slice()
    .reverse()
    .map((r) => r.date.slice(5));

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-xl font-bold text-white">历史尺寸对比</h1>
        <p className="text-gray-500 mt-1">对比客户不同时期的量体数据，分析体型变化</p>
      </div>

      {/* 客户选择器 */}
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
        <p className="text-sm font-medium text-gray-300 mb-3">选择客户</p>
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowCustomerDropdown(true)}
              placeholder="搜索客户姓名或手机号..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-700 rounded-lg text-white placeholder-gray-600 outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20 transition-colors"
            />
          </div>

          {showCustomerDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-gray-800 rounded-lg shadow-xl z-10 max-h-64 overflow-auto">
              {filteredCustomers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setShowCustomerDropdown(false);
                    setSearchQuery('');
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800 transition-colors text-left',
                    selectedCustomer?.id === customer.id && 'bg-[#C9A96E]/5'
                  )}
                >
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{customer.name}</p>
                    <p className="text-sm text-gray-500">{customer.phone}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">最近量体</p>
                    <p className="text-sm text-gray-400">{customer.lastVisit}</p>
                  </div>
                </button>
              ))}
              {filteredCustomers.length === 0 && (
                <div className="px-4 py-6 text-center text-gray-500">
                  未找到匹配的客户
                </div>
              )}
            </div>
          )}
        </div>

        {selectedCustomer && (
          <div className="mt-4 p-3 rounded-lg bg-gray-950 border border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C9A96E]/20 flex items-center justify-center">
                <User className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <div>
                <p className="font-medium text-white">{selectedCustomer.name}</p>
                <p className="text-sm text-gray-500">
                  {selectedCustomer.phone} · 累计 {selectedCustomer.totalVisits} 次量体
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 时间轴选择器 */}
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-gray-300">选择对比记录</p>
          <button
            onClick={swapRecords}
            className="flex items-center gap-2 text-sm text-[#C9A96E] hover:text-[#d4b87a] transition-colors"
          >
            <ArrowLeftRight className="w-4 h-4" />
            交换对比
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 记录A */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 font-medium">基准记录 (A)</p>
            <select
              value={recordA.id}
              onChange={(e) => {
                const rec = mockRecords.find((r) => r.id === e.target.value);
                if (rec) setRecordA(rec);
              }}
              className="w-full px-4 py-3 bg-gray-950 border border-gray-700 rounded-lg text-white outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20 transition-colors"
            >
              {mockRecords.map((record) => (
                <option key={record.id} value={record.id}>
                  {record.date} · {record.styleType === 'suit' ? '西装' : '衬衫'}
                </option>
              ))}
            </select>
          </div>

          {/* 记录B */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 font-medium">对比记录 (B)</p>
            <select
              value={recordB.id}
              onChange={(e) => {
                const rec = mockRecords.find((r) => r.id === e.target.value);
                if (rec) setRecordB(rec);
              }}
              className="w-full px-4 py-3 bg-gray-950 border border-gray-700 rounded-lg text-white outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20 transition-colors"
            >
              {mockRecords.map((record) => (
                <option key={record.id} value={record.id}>
                  {record.date} · {record.styleType === 'suit' ? '西装' : '衬衫'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 尺寸对比表格 */}
        <div className="lg:col-span-2 space-y-4">
          {measurementGroups.map((group) => (
            <div
              key={group.name}
              className="rounded-xl border border-gray-800 bg-gray-900 overflow-hidden"
            >
              <button
                onClick={() => toggleGroup(group.name)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-800/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-[#C9A96E]" />
                  </div>
                  <span className="font-semibold text-white">{group.name}</span>
                  <span className="text-xs text-gray-500">
                    {group.items.length} 项
                  </span>
                </div>
                {expandedGroups.includes(group.name) ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {expandedGroups.includes(group.name) && (
                <div className="border-t border-gray-800">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-800 bg-gray-950/50">
                          <th className="px-4 py-3 text-left font-medium text-gray-400">
                            尺寸部位
                          </th>
                          <th className="px-4 py-3 text-right font-medium text-gray-400">
                            <div className="flex items-center justify-end gap-1">
                              <Calendar className="w-4 h-4" />
                              {recordA.date}
                            </div>
                          </th>
                          <th className="px-4 py-3 text-right font-medium text-gray-400">
                            <div className="flex items-center justify-end gap-1">
                              <Calendar className="w-4 h-4" />
                              {recordB.date}
                            </div>
                          </th>
                          <th className="px-4 py-3 text-right font-medium text-gray-400">
                            差值
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.items.map((key, index) => {
                          const diff = getDiff(key);
                          const diffPercent = getDiffPercent(key);
                          const hasDiff = diff !== 0;

                          return (
                            <tr
                              key={key}
                              className={cn(
                                'border-b border-gray-800/50 last:border-b-0',
                                index % 2 === 0 ? 'bg-gray-950/30' : 'bg-transparent',
                                hasDiff && 'bg-green-500/5'
                              )}
                            >
                              <td className="px-4 py-3 text-gray-300 font-medium">
                                {measurementLabels[key]}
                              </td>
                              <td className="px-4 py-3 text-right text-gray-400">
                                {recordA.measurements[key]}
                                <span className="text-xs text-gray-600 ml-1">cm</span>
                              </td>
                              <td className="px-4 py-3 text-right text-white font-medium">
                                {recordB.measurements[key]}
                                <span className="text-xs text-gray-600 ml-1">cm</span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <div className="flex items-center justify-end gap-1">
                                  {diff > 0 ? (
                                    <TrendingUp className="w-4 h-4 text-green-500" />
                                  ) : diff < 0 ? (
                                    <TrendingDown className="w-4 h-4 text-red-500" />
                                  ) : (
                                    <Minus className="w-4 h-4 text-gray-600" />
                                  )}
                                  <span
                                    className={cn(
                                      'font-medium',
                                      diff > 0
                                        ? 'text-green-500'
                                        : diff < 0
                                        ? 'text-red-500'
                                        : 'text-gray-600'
                                    )}
                                  >
                                    {diff > 0 ? '+' : ''}
                                    {diff.toFixed(1)} cm
                                  </span>
                                  <span
                                    className={cn(
                                      'text-xs',
                                      diff > 0
                                        ? 'text-green-500/70'
                                        : diff < 0
                                        ? 'text-red-500/70'
                                        : 'text-gray-600'
                                    )}
                                  >
                                    ({diff > 0 ? '+' : ''}
                                    {diffPercent}%)
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 右侧分析面板 */}
        <div className="space-y-6">
          {/* 体型变化趋势图 */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
            <h3 className="font-semibold text-white mb-4">胸围变化趋势</h3>
            <SimpleLineChart data={chartData} labels={chartLabels} height={180} />
            <p className="text-xs text-gray-500 mt-2 text-center">
              近一年胸围尺寸变化 (cm)
            </p>
          </div>

          {/* 体型变化分析 */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
            <h3 className="font-semibold text-white mb-4">体型变化分析</h3>
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-400">体重增加趋势</span>
                </div>
                <p className="text-xs text-gray-400">
                  近3个月胸围、腹围均有增长，建议关注体型变化
                </p>
              </div>

              <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-1">
                  <Minus className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-medium text-blue-400">身高无明显变化</span>
                </div>
                <p className="text-xs text-gray-400">
                  背长、袖长等纵向尺寸保持稳定
                </p>
              </div>

              <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium text-amber-400">体型特征稳定</span>
                </div>
                <p className="text-xs text-gray-400">
                  肩型、胸型等体型特征未发生变化
                </p>
              </div>
            </div>
          </div>

          {/* 关键变化指标 */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
            <h3 className="font-semibold text-white mb-4">变化最大的尺寸</h3>
            <div className="space-y-3">
              {['chestCircumference', 'bellyCircumference', 'waistCircumference']
                .sort((a, b) => Math.abs(getDiff(b)) - Math.abs(getDiff(a)))
                .map((key) => {
                  const diff = getDiff(key);
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-400">
                        {measurementLabels[key]}
                      </span>
                      <span
                        className={cn(
                          'text-sm font-medium',
                          diff > 0
                            ? 'text-green-500'
                            : diff < 0
                            ? 'text-red-500'
                            : 'text-gray-500'
                        )}
                      >
                        {diff > 0 ? '+' : ''}
                        {diff.toFixed(1)} cm
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
