import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Package,
  Truck,
  MapPin,
  CheckCircle,
  Clock,
  User,
  Phone,
  Copy,
  ExternalLink,
} from 'lucide-react'
import Timeline from '@/components/shared/Timeline'
import { useFactoryStore } from '@/stores/factoryStore'
import { cn } from '@/lib/utils'

const mockDelivery = {
  id: 'del-002',
  orderId: 'ord-002',
  orderNo: 'GD20240601002',
  customerName: '李女士',
  status: 'shipped',
  carrier: '顺丰速运',
  trackingNo: 'SF1234567890123',
  shippedAt: '2024-06-08 14:30',
  deliveredAt: undefined as string | undefined,
  estimatedDelivery: '2024-06-10 18:00',
  address: {
    name: '李女士',
    phone: '139****5678',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '建国路88号SOHO现代城A座2501',
  },
}

const trackingEvents = [
  { id: '1', title: '快件已签收', description: '已签收，签收人：本人', timestamp: '待签收', status: 'pending' as const },
  { id: '2', title: '派送中', description: '快递员 张师傅 正在派送中', timestamp: '预计 06-10 14:00', status: 'pending' as const },
  { id: '3', title: '到达目的地城市', description: '快件已到达【北京朝阳转运中心】', timestamp: '06-10 08:30', status: 'current' as const },
  { id: '4', title: '运输中', description: '快件已从【上海转运中心】发出', timestamp: '06-09 06:00', status: 'completed' as const },
  { id: '5', title: '运输中', description: '快件已从【上海浦东新区营业点】发出', timestamp: '06-08 20:00', status: 'completed' as const },
  { id: '6', title: '已揽收', description: '顺丰速运 已收取快件', timestamp: '06-08 14:30', status: 'completed' as const },
]

export default function DeliveryDetail() {
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()
  const { deliveryInfo, loading, fetchDelivery, confirmDelivery } = useFactoryStore()
  const [delivery, setDelivery] = useState(mockDelivery)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (orderId) {
      fetchDelivery(orderId)
    }
  }, [orderId, fetchDelivery])

  useEffect(() => {
    if (deliveryInfo) {
      setDelivery({
        ...mockDelivery,
        ...deliveryInfo,
      })
    }
  }, [deliveryInfo])

  const handleCopyTrackingNo = () => {
    navigator.clipboard.writeText(delivery.trackingNo || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleTrackDelivery = () => {
    alert(`跳转到${delivery.carrier}官网查询物流`)
  }

  const handleConfirmDelivery = async () => {
    if (orderId) {
      await confirmDelivery(orderId)
      alert('签收成功')
    }
  }

  const isDelivered = delivery.status === 'delivered'
  const isShipped = delivery.status === 'shipped'

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/factory/delivery')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-600 dark:text-gray-300" />
        </button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              交付详情
            </h1>
            <span className={cn(
              'px-2.5 py-1 rounded text-sm font-medium',
              delivery.status === 'preparing' && 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
              delivery.status === 'shipped' && 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
              delivery.status === 'delivered' && 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
            )}>
              {delivery.status === 'preparing' && '待发货'}
              {delivery.status === 'shipped' && '运输中'}
              {delivery.status === 'delivered' && '已签收'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            订单号：{delivery.orderNo}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
              <Truck size={20} className="text-amber-500" />
              物流进度
            </h2>

            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'w-12 h-12 rounded-full flex items-center justify-center',
                  isDelivered ? 'bg-green-100 dark:bg-green-900/30' : 'bg-blue-100 dark:bg-blue-900/30'
                )}>
                  {isDelivered ? (
                    <CheckCircle size={24} className="text-green-500" />
                  ) : (
                    <Truck size={24} className="text-blue-500" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {isDelivered ? '快件已签收' : '快件运输中'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {isDelivered
                      ? `签收时间：${delivery.deliveredAt || ''}`
                      : `预计送达：${delivery.estimatedDelivery || ''}`}
                  </p>
                </div>
              </div>

              <button
                onClick={handleTrackDelivery}
                className="flex items-center gap-1.5 text-sm text-amber-600 dark:text-amber-400 hover:underline"
              >
                <ExternalLink size={16} />
                官网查询
              </button>
            </div>

            <div className="relative">
              <Timeline events={trackingEvents} />
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <Package size={20} className="text-amber-500" />
              物流信息
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">物流公司</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {delivery.carrier || '待发货'}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500 mb-1">运单号</p>
                  {delivery.trackingNo && (
                    <button
                      onClick={handleCopyTrackingNo}
                      className="text-amber-600 dark:text-amber-400 text-xs hover:underline flex items-center gap-1"
                    >
                      <Copy size={12} />
                      {copied ? '已复制' : '复制'}
                    </button>
                  )}
                </div>
                <p className="font-medium text-gray-900 dark:text-gray-100 font-mono">
                  {delivery.trackingNo || '待发货'}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">发货时间</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {delivery.shippedAt || '待发货'}
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">预计送达</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {delivery.estimatedDelivery || '待发货'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-amber-500" />
              收货地址
            </h3>

            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <User size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">收件人</p>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {delivery.address.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Phone size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">联系电话</p>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {delivery.address.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">详细地址</p>
                  <p className="text-gray-900 dark:text-gray-100 text-sm">
                    {delivery.address.province}
                    {delivery.address.city}
                    {delivery.address.district}
                    {delivery.address.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-amber-500" />
              订单信息
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">订单号</span>
                <span className="text-gray-900 dark:text-gray-100 font-medium">
                  {delivery.orderNo}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">客户名称</span>
                <span className="text-gray-900 dark:text-gray-100">
                  {delivery.customerName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">订单状态</span>
                <span className={cn(
                  'font-medium',
                  delivery.status === 'preparing' && 'text-amber-600 dark:text-amber-400',
                  delivery.status === 'shipped' && 'text-blue-600 dark:text-blue-400',
                  delivery.status === 'delivered' && 'text-green-600 dark:text-green-400'
                )}>
                  {delivery.status === 'preparing' && '待发货'}
                  {delivery.status === 'shipped' && '运输中'}
                  {delivery.status === 'delivered' && '已签收'}
                </span>
              </div>
            </div>
          </div>

          {isShipped && (
            <button
              onClick={handleConfirmDelivery}
              className="w-full py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle size={20} />
              确认签收
            </button>
          )}

          {isDelivered && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 text-center">
              <CheckCircle size={32} className="mx-auto mb-2 text-green-500" />
              <p className="font-medium text-green-700 dark:text-green-400">
                订单已签收
              </p>
              <p className="text-sm text-green-600 dark:text-green-500 mt-1">
                签收时间：{delivery.deliveredAt}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
