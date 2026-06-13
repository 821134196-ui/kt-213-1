import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Package,
  Truck,
  MapPin,
  CheckCircle,
  Send,
  X,
  Search,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DeliveryInfo, ShippingAddress } from '../../../shared/types'

type TabType = 'preparing' | 'shipped' | 'delivered'

interface DeliveryItem {
  id: string
  orderId: string
  orderNo: string
  customerName: string
  status: 'preparing' | 'shipped' | 'delivered'
  carrier?: string
  trackingNo?: string
  shippedAt?: string
  deliveredAt?: string
  address: ShippingAddress
}

const mockDeliveries: DeliveryItem[] = [
  {
    id: 'del-001',
    orderId: 'ord-001',
    orderNo: 'GD20240601001',
    customerName: '王先生',
    status: 'preparing',
    address: {
      name: '王先生',
      phone: '138****1234',
      province: '上海市',
      city: '上海市',
      district: '浦东新区',
      detail: '陆家嘴环路1000号1203室',
    },
  },
  {
    id: 'del-002',
    orderId: 'ord-002',
    orderNo: 'GD20240601002',
    customerName: '李女士',
    status: 'shipped',
    carrier: '顺丰速运',
    trackingNo: 'SF1234567890123',
    shippedAt: '2024-06-08 14:30',
    address: {
      name: '李女士',
      phone: '139****5678',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号SOHO现代城A座2501',
    },
  },
  {
    id: 'del-003',
    orderId: 'ord-003',
    orderNo: 'GD20240601003',
    customerName: '张总',
    status: 'delivered',
    carrier: '京东物流',
    trackingNo: 'JD9876543210987',
    shippedAt: '2024-06-05 10:00',
    deliveredAt: '2024-06-07 09:30',
    address: {
      name: '张总',
      phone: '137****9012',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南路腾讯大厦36层',
    },
  },
  {
    id: 'del-004',
    orderId: 'ord-004',
    orderNo: 'GD20240601004',
    customerName: '陈先生',
    status: 'shipped',
    carrier: '中通快递',
    trackingNo: 'ZT5678901234567',
    shippedAt: '2024-06-09 16:20',
    address: {
      name: '陈先生',
      phone: '136****3456',
      province: '浙江省',
      city: '杭州市',
      district: '西湖区',
      detail: '文三路478号华星时代广场B座1802',
    },
  },
  {
    id: 'del-005',
    orderId: 'ord-005',
    orderNo: 'GD20240601005',
    customerName: '刘女士',
    status: 'preparing',
    address: {
      name: '刘女士',
      phone: '135****7890',
      province: '江苏省',
      city: '南京市',
      district: '鼓楼区',
      detail: '中山路18号德基广场L2层',
    },
  },
  {
    id: 'del-006',
    orderId: 'ord-006',
    orderNo: 'GD20240601006',
    customerName: '赵先生',
    status: 'delivered',
    carrier: '顺丰速运',
    trackingNo: 'SF2345678901234',
    shippedAt: '2024-06-03 11:00',
    deliveredAt: '2024-06-04 15:00',
    address: {
      name: '赵先生',
      phone: '134****2345',
      province: '四川省',
      city: '成都市',
      district: '锦江区',
      detail: '春熙路步行街IFS国际金融中心3楼',
    },
  },
]

const tabConfig = {
  preparing: { label: '待发货', icon: Package, count: 2 },
  shipped: { label: '已发货', icon: Truck, count: 2 },
  delivered: { label: '已签收', icon: CheckCircle, count: 2 },
}

export default function DeliveryList() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<TabType>('preparing')
  const [searchQuery, setSearchQuery] = useState('')
  const [showShipModal, setShowShipModal] = useState(false)
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryItem | null>(null)
  const [carrier, setCarrier] = useState('')
  const [trackingNo, setTrackingNo] = useState('')

  const filteredDeliveries = mockDeliveries.filter((item) => {
    if (item.status !== activeTab) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        item.orderNo.toLowerCase().includes(query) ||
        item.customerName.toLowerCase().includes(query) ||
        (item.trackingNo || '').toLowerCase().includes(query)
      )
    }
    return true
  })

  const handleShip = (delivery: DeliveryItem) => {
    setSelectedDelivery(delivery)
    setCarrier('')
    setTrackingNo('')
    setShowShipModal(true)
  }

  const handleSubmitShip = () => {
    if (!carrier || !trackingNo) return
    alert(`发货成功：${carrier} - ${trackingNo}`)
    setShowShipModal(false)
  }

  const handleViewDetail = (delivery: DeliveryItem) => {
    navigate(`/factory/delivery/${delivery.orderId}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">交付管理</h1>
          <p className="text-sm text-gray-500 mt-1">管理订单发货与物流跟踪</p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800">
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800">
          <div className="flex">
            {(Object.keys(tabConfig) as TabType[]).map((key) => {
              const tab = tabConfig[key]
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={cn(
                    'flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 -mb-px',
                    activeTab === key
                      ? 'text-amber-600 dark:text-amber-400 border-amber-500'
                      : 'text-gray-500 border-transparent hover:text-gray-700 dark:hover:text-gray-300'
                  )}
                >
                  <tab.icon size={18} />
                  {tab.label}
                  <span className={cn(
                    'px-2 py-0.5 text-xs rounded-full',
                    activeTab === key
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                      : 'bg-gray-100 text-gray-600 dark:bg-zinc-800 dark:text-gray-400'
                  )}>
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="px-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索订单号/客户/运单号..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 w-64 bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:text-gray-100"
              />
            </div>
          </div>
        </div>

        <div className="p-4">
          {filteredDeliveries.length === 0 ? (
            <div className="py-12 text-center text-gray-400">
              <Package size={48} className="mx-auto mb-3 opacity-50" />
              <p>暂无{tabConfig[activeTab].label}订单</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredDeliveries.map((delivery) => (
                <div
                  key={delivery.id}
                  className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {delivery.orderNo}
                        </span>
                        <span className="text-sm text-gray-500">{delivery.customerName}</span>
                        <span className={cn(
                          'px-2 py-0.5 text-xs font-medium rounded',
                          delivery.status === 'preparing' && 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
                          delivery.status === 'shipped' && 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
                          delivery.status === 'delivered' && 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        )}>
                          {tabConfig[delivery.status].label}
                        </span>
                      </div>

                      <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <MapPin size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                        <span>
                          {delivery.address.province}
                          {delivery.address.city}
                          {delivery.address.district}
                          {delivery.address.detail}
                        </span>
                      </div>

                      {delivery.carrier && (
                        <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                          <span>
                            <span className="text-gray-400">物流公司：</span>
                            {delivery.carrier}
                          </span>
                          {delivery.trackingNo && (
                            <span>
                              <span className="text-gray-400">运单号：</span>
                              {delivery.trackingNo}
                            </span>
                          )}
                        </div>
                      )}

                      {delivery.shippedAt && (
                        <div className="mt-1 text-sm text-gray-400">
                          发货时间：{delivery.shippedAt}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {delivery.status === 'preparing' && (
                        <button
                          onClick={() => handleShip(delivery)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors"
                        >
                          <Send size={16} />
                          发货
                        </button>
                      )}
                      {delivery.status !== 'preparing' && (
                        <button
                          onClick={() => handleViewDetail(delivery)}
                          className="text-sm text-amber-600 dark:text-amber-400 hover:underline"
                        >
                          查看详情
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showShipModal && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-xl w-full max-w-md mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-zinc-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                订单发货
              </h2>
              <button
                onClick={() => setShowShipModal(false)}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="p-3 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                <p className="text-sm text-gray-500">订单号</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {selectedDelivery.orderNo}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  物流公司
                </label>
                <select
                  value={carrier}
                  onChange={(e) => setCarrier(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:bg-zinc-800 dark:text-gray-100"
                >
                  <option value="">请选择物流公司</option>
                  <option value="顺丰速运">顺丰速运</option>
                  <option value="京东物流">京东物流</option>
                  <option value="中通快递">中通快递</option>
                  <option value="圆通速递">圆通速递</option>
                  <option value="申通快递">申通快递</option>
                  <option value="韵达快递">韵达快递</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  运单号
                </label>
                <input
                  type="text"
                  value={trackingNo}
                  onChange={(e) => setTrackingNo(e.target.value)}
                  placeholder="请输入运单号"
                  className="w-full px-3 py-2 border border-gray-200 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:bg-zinc-800 dark:text-gray-100"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-zinc-800">
              <button
                onClick={() => setShowShipModal(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg text-sm transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSubmitShip}
                disabled={!carrier || !trackingNo}
                className="px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                确认发货
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
