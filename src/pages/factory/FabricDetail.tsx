import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Ruler,
  Scale,
  Palette,
  ThermometerSun,
  Wind,
  Shield,
  AlertTriangle,
  Clock,
  Package,
  Sparkles,
  Droplets,
} from 'lucide-react'
import FabricColorSwatch from '@/components/shared/FabricColorSwatch'
import Timeline from '@/components/shared/Timeline'
import { useFactoryStore } from '@/stores/factoryStore'
import { cn } from '@/lib/utils'
import type { Fabric, FabricColorSwatch as FabricColorSwatchType } from '../../../shared/types'

const mockFabric: Fabric = {
  id: 'fab-001',
  name: '藏青色精纺羊毛',
  code: 'WB-001',
  composition: '100% 羊毛',
  season: ['春秋', '冬'],
  weight: 280,
  width: 150,
  pricePerMeter: 380,
  stockMeter: 156,
  colorSwatches: [
    { name: '藏青', hex: '#1a2332' },
    { name: '深灰', hex: '#3d3d3d' },
    { name: '驼色', hex: '#b8860b' },
    { name: '酒红', hex: '#722f37' },
    { name: '墨绿', hex: '#1a4d1a' },
    { name: '咖啡', hex: '#4a3728' },
    { name: '米白', hex: '#f5f5dc' },
    { name: '宝蓝', hex: '#4169e1' },
  ],
  thumbnail: '',
  inStock: true,
  description: '高品质精纺羊毛面料，采用澳洲美利奴羊毛，经过精纺工艺制成。手感细腻柔软，垂坠感极佳，光泽自然柔和，是高端商务西装的首选面料。',
  suitableStyles: ['西装', '西裤', '马甲'],
  careInstructions: [
    '建议干洗，避免水洗缩水',
    '低温蒸汽熨烫，温度不超过150°C',
    '悬挂存放，避免挤压变形',
    '防虫防蛀，定期通风',
    '避免尖锐物勾丝',
  ],
  physicalParams: {
    shrinkage: 3,
    pilling: '4级',
    breathability: '良好',
  },
}

const stockLogs = [
  { id: '1', event: '入库', change: 100, balance: 256, operator: '库管员 A', timestamp: '2024-05-20 10:30', reason: '新批次到货' },
  { id: '2', event: '出库', change: -50, balance: 156, operator: '裁剪车间', timestamp: '2024-06-01 09:00', reason: '订单裁剪用料' },
  { id: '3', event: '出库', change: -20, balance: 136, operator: '裁剪车间', timestamp: '2024-06-05 14:20', reason: '订单裁剪用料' },
  { id: '4', event: '盘点', change: -5, balance: 131, operator: '库管员 A', timestamp: '2024-06-08 16:00', reason: '库存盘点损耗' },
]

const timelineEvents = [
  { id: '1', title: '面料入库', description: '新批次到货，入库 100米', timestamp: '05-20 10:30', status: 'completed' as const },
  { id: '2', title: '订单用料', description: '裁剪车间领料 50米', timestamp: '06-01 09:00', status: 'completed' as const },
  { id: '3', title: '订单用料', description: '裁剪车间领料 20米', timestamp: '06-05 14:20', status: 'completed' as const },
  { id: '4', title: '库存盘点', description: '损耗 5米', timestamp: '06-08 16:00', status: 'current' as const },
  { id: '5', title: '补货中', description: '预计 06-15 到货', timestamp: '预计 06-15', status: 'pending' as const },
]

export default function FabricDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentFabric, loading, fetchFabric } = useFactoryStore()
  const [fabric, setFabric] = useState<Fabric>(mockFabric)
  const [selectedColor, setSelectedColor] = useState<FabricColorSwatchType>(mockFabric.colorSwatches[0])
  const [scrollIndex, setScrollIndex] = useState(0)
  const [activeTab, setActiveTab] = useState<'info' | 'stock'>('info')

  useEffect(() => {
    if (id) {
      fetchFabric(id)
    }
  }, [id, fetchFabric])

  useEffect(() => {
    if (currentFabric) {
      setFabric(currentFabric)
      if (currentFabric.colorSwatches.length > 0) {
        setSelectedColor(currentFabric.colorSwatches[0])
      }
    }
  }, [currentFabric])

  const visibleColors = 5
  const maxScrollIndex = Math.max(0, fabric.colorSwatches.length - visibleColors)

  const scrollColors = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setScrollIndex(Math.max(0, scrollIndex - 1))
    } else {
      setScrollIndex(Math.min(maxScrollIndex, scrollIndex + 1))
    }
  }

  const isLowStock = fabric.stockMeter > 0 && fabric.stockMeter < 20

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/factory/fabrics')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {fabric.name}
            </h1>
            <span className="text-sm text-gray-500">{fabric.code}</span>
            {!fabric.inStock && (
              <span className="px-2.5 py-1 bg-gray-200 text-gray-600 text-xs rounded dark:bg-zinc-700 dark:text-gray-400">
                暂时缺货
              </span>
            )}
            {isLowStock && (
              <span className="flex items-center gap-1 px-2.5 py-1 bg-red-100 text-red-600 text-xs rounded dark:bg-red-900/30 dark:text-red-400">
                <AlertTriangle size={12} />
                低库存
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">{fabric.composition}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800 overflow-hidden">
            <div
              className="h-80 flex items-center justify-center"
              style={{ backgroundColor: selectedColor.hex }}
            >
              <div className="text-center">
                <p className="text-white/80 text-lg font-medium">{selectedColor.name}</p>
                <p className="text-white/60 text-sm mt-1">{fabric.name}</p>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900 dark:text-gray-100">色卡</h3>
                <span className="text-sm text-gray-500">
                  共 {fabric.colorSwatches.length} 个颜色
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => scrollColors('left')}
                  disabled={scrollIndex === 0}
                  className="p-1.5 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex-1 flex justify-center gap-3 overflow-hidden">
                  {fabric.colorSwatches
                    .slice(scrollIndex, scrollIndex + visibleColors)
                    .map((swatch, index) => (
                      <FabricColorSwatch
                        key={index}
                        swatch={swatch}
                        size="lg"
                        selected={selectedColor.hex === swatch.hex}
                        onClick={() => setSelectedColor(swatch)}
                        showName
                      />
                    ))}
                </div>

                <button
                  onClick={() => scrollColors('right')}
                  disabled={scrollIndex >= maxScrollIndex}
                  className="p-1.5 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800">
            <div className="flex border-b border-gray-200 dark:border-zinc-800">
              <button
                onClick={() => setActiveTab('info')}
                className={cn(
                  'px-6 py-3 text-sm font-medium transition-colors',
                  activeTab === 'info'
                    ? 'text-amber-600 dark:text-amber-400 border-b-2 border-amber-500'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                )}
              >
                面料信息
              </button>
              <button
                onClick={() => setActiveTab('stock')}
                className={cn(
                  'px-6 py-3 text-sm font-medium transition-colors',
                  activeTab === 'stock'
                    ? 'text-amber-600 dark:text-amber-400 border-b-2 border-amber-500'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                )}
              >
                库存明细
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'info' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                    <Palette size={18} />
                    面料描述
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {fabric.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Scale size={18} className="text-amber-500" />
                      <span className="text-sm text-gray-500">克重</span>
                    </div>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {fabric.weight} g/m²
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Ruler size={18} className="text-amber-500" />
                      <span className="text-sm text-gray-500">门幅</span>
                    </div>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {fabric.width} cm
                    </p>
                  </div>
                </div>

                  <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                      <Shield size={18} className="text-amber-500" />
                      物理参数
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <ThermometerSun size={14} className="text-gray-400" />
                        <span className="text-xs text-gray-500">缩水率</span>
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {fabric.physicalParams.shrinkage}%
                      </p>
                    </div>
                      <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Sparkles size={14} className="text-gray-400" />
                        <span className="text-xs text-gray-500">起球性</span>
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {fabric.physicalParams.pilling}
                      </p>
                    </div>
                      <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Wind size={14} className="text-gray-400" />
                        <span className="text-xs text-gray-500">透气性</span>
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {fabric.physicalParams.breathability}
                      </p>
                    </div>
                  </div>
                </div>

                  <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                      <Package size={18} className="text-amber-500" />
                      适用款式
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {fabric.suitableStyles.map((style) => (
                        <span
                          key={style}
                          className="px-3 py-1 bg-white dark:bg-zinc-700 text-sm text-gray-700 dark:text-gray-300 rounded-full"
                        >
                          {style}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                      <Droplets size={18} className="text-amber-500" />
                      保养说明
                    </h4>
                    <ul className="space-y-2">
                      {fabric.careInstructions.map((instruction, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <span className="text-amber-500 mt-0.5">•</span>
                          {instruction}
                      </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'stock' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Package size={18} className="text-amber-500" />
                        <span className="text-sm text-gray-500">当前库存</span>
                      </div>
                      <p className={cn(
                        'text-2xl font-bold',
                        isLowStock ? 'text-red-500' : 'text-gray-900 dark:text-gray-100'
                      )}>
                        {fabric.stockMeter} 米
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock size={18} className="text-amber-500" />
                        <span className="text-sm text-gray-500">单价</span>
                      </div>
                      <p className="text-2xl font-bold text-amber-500">
                        ¥{fabric.pricePerMeter}/米
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-4">库存变动记录</h4>
                    <Timeline events={timelineEvents} />
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">详细日志</h4>
                    <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-zinc-700">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 dark:bg-zinc-800">
                          <tr>
                            <th className="px-4 py-2 text-left text-gray-500 font-medium">时间</th>
                            <th className="px-4 py-2 text-left text-gray-500 font-medium">类型</th>
                            <th className="px-4 py-2 text-right text-gray-500 font-medium">变动</th>
                            <th className="px-4 py-2 text-right text-gray-500 font-medium">结存</th>
                            <th className="px-4 py-2 text-left text-gray-500 font-medium">操作人</th>
                            <th className="px-4 py-2 text-left text-gray-500 font-medium">备注</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                          {stockLogs.map((log) => (
                            <tr key={log.id}>
                              <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                                {log.timestamp}
                              </td>
                              <td className="px-4 py-3">
                                <span className={cn(
                                  'px-2 py-0.5 rounded text-xs font-medium',
                                  log.change > 0
                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                )}>
                                  {log.event}
                                </span>
                              </td>
                              <td className={cn(
                                'px-4 py-3 text-right font-medium',
                                log.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                              )}>
                                {log.change > 0 ? '+' : ''}{log.change}m
                              </td>
                              <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100">
                                {log.balance}m
                              </td>
                              <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                                {log.operator}
                              </td>
                              <td className="px-4 py-3 text-gray-500">{log.reason}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">基础信息</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
              <span className="text-gray-500">面料编码</span>
              <span className="text-gray-900 dark:text-gray-100 font-medium">{fabric.code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">成分</span>
              <span className="text-gray-900 dark:text-gray-100">{fabric.composition}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">克重</span>
              <span className="text-gray-900 dark:text-gray-100">{fabric.weight}g/m²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">门幅</span>
              <span className="text-gray-900 dark:text-gray-100">{fabric.width}cm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">适用季节</span>
              <span className="text-gray-900 dark:text-gray-100">{fabric.season.join('、')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">单价</span>
              <span className="text-amber-500 font-bold">¥{fabric.pricePerMeter}/米</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">库存</span>
              <span className={cn(
                'font-medium',
                isLowStock ? 'text-red-500' : 'text-gray-900 dark:text-gray-100'
              )}>
                {fabric.stockMeter}米
              </span>
            </div>
          </div>
        </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">推荐款式</h3>
            <div className="space-y-2">
              {fabric.suitableStyles.map((style) => (
                <div
                  key={style}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-zinc-800 rounded-lg"
                >
                <span className="text-sm text-gray-700 dark:text-gray-300">{style}</span>
                <button className="text-xs text-amber-600 dark:text-amber-400 hover:underline">
                  查看
                </button>
              </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
            <h3 className="font-semibold mb-2">快速操作</h3>
            <div className="space-y-2">
              <button className="w-full py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
                申请调货
              </button>
              <button className="w-full py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
                库存预警设置
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
