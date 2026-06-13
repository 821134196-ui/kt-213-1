import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Filter, AlertTriangle, Grid, List } from 'lucide-react'
import FabricColorSwatch from '@/components/shared/FabricColorSwatch'
import { useFactoryStore } from '@/stores/factoryStore'
import { cn } from '@/lib/utils'
import type { Fabric } from '../../../shared/types'

const mockFabrics: Fabric[] = [
  {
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
    ],
    thumbnail: '',
    inStock: true,
    description: '高品质精纺羊毛面料，手感细腻，垂坠感好，适合制作商务西装。',
    suitableStyles: ['西装', '西裤', '马甲'],
    careInstructions: ['干洗', '低温熨烫', '悬挂存放'],
    physicalParams: {
      shrinkage: 3,
      pilling: '4级',
      breathability: '良好',
    },
  },
  {
    id: 'fab-002',
    name: '白色高支棉',
    code: 'CT-001',
    composition: '100% 长绒棉',
    season: ['春', '夏', '秋'],
    weight: 120,
    width: 145,
    pricePerMeter: 168,
    stockMeter: 320,
    colorSwatches: [
      { name: '漂白', hex: '#ffffff' },
      { name: '米白', hex: '#f5f5dc' },
      { name: '浅蓝', hex: '#87ceeb' },
      { name: '粉色', hex: '#ffc0cb' },
    ],
    thumbnail: '',
    inStock: true,
    description: '80支高支长绒棉，透气舒适，光泽柔和，是正装衬衫的首选面料。',
    suitableStyles: ['衬衫'],
    careInstructions: ['可机洗', '中温熨烫', '避免暴晒'],
    physicalParams: {
      shrinkage: 2,
      pilling: '5级',
      breathability: '优秀',
    },
  },
  {
    id: 'fab-003',
    name: '深灰色法兰绒',
    code: 'FL-001',
    composition: '95% 羊毛 5% 羊绒',
    season: ['秋', '冬'],
    weight: 340,
    width: 152,
    pricePerMeter: 520,
    stockMeter: 45,
    colorSwatches: [
      { name: '深灰', hex: '#2f2f2f' },
      { name: '中灰', hex: '#696969' },
      { name: '炭灰', hex: '#3c3c3c' },
    ],
    thumbnail: '',
    inStock: true,
    description: '法兰绒面料，表面有细腻绒毛，保暖性极佳，适合冬季正装。',
    suitableStyles: ['西装', '大衣'],
    careInstructions: ['干洗', '蒸汽熨烫', '防潮存放'],
    physicalParams: {
      shrinkage: 4,
      pilling: '3级',
      breathability: '一般',
    },
  },
  {
    id: 'fab-004',
    name: '深蓝色华达呢',
    code: 'GV-001',
    composition: '70% 羊毛 30% 涤纶',
    season: ['春秋', '冬'],
    weight: 260,
    width: 150,
    pricePerMeter: 220,
    stockMeter: 8,
    colorSwatches: [
      { name: '深蓝', hex: '#000080' },
      { name: '藏青', hex: '#00004c' },
    ],
    thumbnail: '',
    inStock: true,
    description: '经典华达呢面料，斜纹清晰，耐磨耐用，性价比高。',
    suitableStyles: ['西装', '西裤'],
    careInstructions: ['干洗', '中温熨烫'],
    physicalParams: {
      shrinkage: 2,
      pilling: '4级',
      breathability: '良好',
    },
  },
  {
    id: 'fab-005',
    name: '粉色提花棉',
    code: 'CT-002',
    composition: '100% 埃及长绒棉',
    season: ['春', '夏'],
    weight: 100,
    width: 142,
    pricePerMeter: 268,
    stockMeter: 0,
    colorSwatches: [
      { name: '粉色', hex: '#ffb6c1' },
      { name: '浅紫', hex: '#e6e6fa' },
    ],
    thumbnail: '',
    inStock: false,
    description: '提花工艺棉质面料，有细腻纹理，优雅精致，适合女士衬衫。',
    suitableStyles: ['衬衫'],
    careInstructions: ['手洗最佳', '低温熨烫', '平铺晾干'],
    physicalParams: {
      shrinkage: 3,
      pilling: '4级',
      breathability: '优秀',
    },
  },
  {
    id: 'fab-006',
    name: '黑色丝绒',
    code: 'VL-001',
    composition: '80% 真丝 20% 粘胶',
    season: ['秋', '冬'],
    weight: 200,
    width: 140,
    pricePerMeter: 680,
    stockMeter: 28,
    colorSwatches: [
      { name: '黑色', hex: '#000000' },
      { name: '酒红', hex: '#722f37' },
      { name: '墨绿', hex: '#1a4d1a' },
    ],
    thumbnail: '',
    inStock: true,
    description: '真丝丝绒面料，光泽柔和，触感丝滑，适合晚宴礼服和青果领西装。',
    suitableStyles: ['西装', '礼服'],
    careInstructions: ['专业干洗', '不可熨烫', '悬挂存放'],
    physicalParams: {
      shrinkage: 5,
      pilling: '3级',
      breathability: '良好',
    },
  },
]

const seasonOptions = ['全部', '春', '夏', '春秋', '秋', '冬']
const compositionOptions = ['全部', '羊毛', '棉质', '丝质', '混纺']

export default function FabricList() {
  const navigate = useNavigate()
  const { fabrics, loading, fetchFabrics } = useFactoryStore()
  const [displayFabrics, setDisplayFabrics] = useState<Fabric[]>(mockFabrics)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSeason, setSelectedSeason] = useState('全部')
  const [selectedComposition, setSelectedComposition] = useState('全部')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(true)

  useEffect(() => {
    fetchFabrics()
  }, [fetchFabrics])

  useEffect(() => {
    if (fabrics.length > 0) {
      setDisplayFabrics(fabrics)
    }
  }, [fabrics])

  const filteredFabrics = displayFabrics.filter((fabric) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      if (!fabric.name.toLowerCase().includes(query) && !fabric.code.toLowerCase().includes(query)) {
        return false
      }
    }
    if (selectedSeason !== '全部' && !fabric.season.includes(selectedSeason)) {
      return false
    }
    if (inStockOnly && !fabric.inStock) {
      return false
    }
    if (fabric.pricePerMeter < priceRange[0] || fabric.pricePerMeter > priceRange[1]) {
      return false
    }
    return true
  })

  const isLowStock = (fabric: Fabric) => fabric.stockMeter > 0 && fabric.stockMeter < 20

  return (
    <div className="h-full flex gap-6">
      <aside
        className={cn(
          'bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800 p-5 transition-all',
          showFilters ? 'w-64 flex-shrink-0' : 'w-0 p-0 border-0 overflow-hidden'
        )}
      >
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <Filter size={18} />
              筛选
            </h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              季节
            </label>
            <div className="flex flex-wrap gap-2">
              {seasonOptions.map((season) => (
                <button
                  key={season}
                  onClick={() => setSelectedSeason(season)}
                  className={cn(
                    'px-3 py-1 text-sm rounded-full transition-colors',
                    selectedSeason === season
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-700'
                  )}
                >
                  {season}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              成分
            </label>
            <div className="flex flex-wrap gap-2">
              {compositionOptions.map((comp) => (
                <button
                  key={comp}
                  onClick={() => setSelectedComposition(comp)}
                  className={cn(
                    'px-3 py-1 text-sm rounded-full transition-colors',
                    selectedComposition === comp
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-700'
                  )}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              价格区间 (¥/米)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="w-20 px-2 py-1 text-sm border border-gray-200 dark:border-zinc-700 rounded-md dark:bg-zinc-800 dark:text-gray-100"
              />
              <span className="text-gray-400">-</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-20 px-2 py-1 text-sm border border-gray-200 dark:border-zinc-700 rounded-md dark:bg-zinc-800 dark:text-gray-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="inStock"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="rounded border-gray-300 text-amber-500 focus:ring-amber-500"
            />
            <label htmlFor="inStock" className="text-sm text-gray-700 dark:text-gray-300">
              仅显示有货
            </label>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">面料库</h1>
            <p className="text-sm text-gray-500 mt-1">共 {filteredFabrics.length} 款面料</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索面料名称/编码..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-64 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:text-gray-100"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                'p-2 rounded-lg border transition-colors',
                showFilters
                  ? 'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400'
                  : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-400'
              )}
            >
              <Filter size={18} />
            </button>

            <div className="flex items-center border border-gray-200 dark:border-zinc-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 transition-colors',
                  viewMode === 'grid'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white dark:bg-zinc-900 text-gray-600 dark:text-gray-400'
                )}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 transition-colors',
                  viewMode === 'list'
                    ? 'bg-amber-500 text-white'
                    : 'bg-white dark:bg-zinc-900 text-gray-600 dark:text-gray-400'
                )}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-3 gap-4">
              {filteredFabrics.map((fabric) => (
                <div
                  key={fabric.id}
                  onClick={() => navigate(`/factory/fabrics/${fabric.id}`)}
                  className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div
                    className="h-40 bg-cover bg-center relative"
                    style={{
                      background: `linear-gradient(135deg, ${fabric.colorSwatches[0]?.hex || '#ccc'} 0%, ${fabric.colorSwatches[1]?.hex || '#999'} 100%)`,
                    }}
                  >
                    {!fabric.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="px-3 py-1 bg-gray-800 text-white text-sm rounded">
                          暂时缺货
                        </span>
                      </div>
                    )}
                    {isLowStock(fabric) && (
                      <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-red-500 text-white text-xs rounded">
                        <AlertTriangle size={12} />
                        低库存
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-gray-100">
                          {fabric.name}
                        </h3>
                        <p className="text-xs text-gray-500">{fabric.code}</p>
                      </div>
                      <span className="text-amber-500 font-bold">¥{fabric.pricePerMeter}/米</span>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                      {fabric.composition} · {fabric.weight}g/m²
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {fabric.colorSwatches.slice(0, 4).map((swatch, index) => (
                          <FabricColorSwatch key={index} swatch={swatch} size="sm" />
                        ))}
                        {fabric.colorSwatches.length > 4 && (
                          <span className="text-xs text-gray-400 ml-1">
                            +{fabric.colorSwatches.length - 4}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400">库存 {fabric.stockMeter}m</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredFabrics.map((fabric) => (
                <div
                  key={fabric.id}
                  onClick={() => navigate(`/factory/fabrics/${fabric.id}`)}
                  className="bg-white dark:bg-zinc-900 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-zinc-800 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-16 h-16 rounded-lg flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${fabric.colorSwatches[0]?.hex || '#ccc'} 0%, ${fabric.colorSwatches[1]?.hex || '#999'} 100%)`,
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-gray-900 dark:text-gray-100">
                        {fabric.name}
                      </h3>
                      <span className="text-xs text-gray-500">{fabric.code}</span>
                      {isLowStock(fabric) && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded dark:bg-red-900/30 dark:text-red-400">
                          <AlertTriangle size={12} />
                          低库存
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {fabric.composition} · {fabric.weight}g/m² · {fabric.season.join('/')}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-amber-500 font-bold">¥{fabric.pricePerMeter}/米</p>
                    <p className="text-xs text-gray-400 mt-1">库存 {fabric.stockMeter}m</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
