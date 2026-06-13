import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronLeft,
  MapPin,
  Phone,
  Calendar,
  Clock,
  Truck,
  Scissors,
  Shirt,
  Wrench,
  Star,
  MessageCircle,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import StatusBadge from '@/components/shared/StatusBadge';
import { formatPrice, formatDate, getStatusText } from '@/utils/helpers';
import type { Order, WorkOrderEvent } from '../../../shared/types';
import { cn } from '@/lib/utils';

const mockOrder: Order = {
  id: '1',
  orderNo: '20240115ABC123',
  customerId: 'c1',
  customerName: '张三',
  styleType: 'suit',
  styleConfig: {
    collarType: '平驳领',
    sleeveType: '长袖',
    placketType: '单排扣',
    pocketType: '嵌线袋',
    buttonType: '树脂扣',
    liningType: '全衬',
  },
  fabricId: 'f1',
  fabricName: '意大利纯羊毛 - 藏青色',
  measurementMethod: 'in_store',
  status: 'sewing',
  totalAmount: 3699,
  paidAt: '2024-01-15T11:00:00Z',
  shippingAddress: {
    name: '张三',
    phone: '138****8888',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '建国路88号SOHO现代城A座1201室',
  },
  workOrderId: 'wo1',
  measurementId: 'm1',
  createdAt: '2024-01-15T10:30:00Z',
};

const mockTimeline: WorkOrderEvent[] = [
  {
    station: '订单创建',
    status: 'completed',
    operator: '系统',
    timestamp: '2024-01-15T10:30:00Z',
  },
  {
    station: '支付完成',
    status: 'completed',
    operator: '系统',
    timestamp: '2024-01-15T11:00:00Z',
  },
  {
    station: '量体数据确认',
    status: 'completed',
    operator: '李师傅',
    timestamp: '2024-01-16T14:00:00Z',
    notes: '客户到店量体，数据已确认',
  },
  {
    station: '纸样制作',
    status: 'completed',
    operator: '王师傅',
    timestamp: '2024-01-17T09:00:00Z',
  },
  {
    station: '裁剪',
    status: 'completed',
    operator: '张师傅',
    timestamp: '2024-01-18T10:00:00Z',
  },
  {
    station: '缝制',
    status: 'started',
    operator: '刘师傅',
    timestamp: '2024-01-19T08:30:00Z',
  },
  {
    station: '试穿',
    status: 'started',
    operator: '',
    timestamp: '',
  },
  {
    station: '整烫',
    status: 'started',
    operator: '',
    timestamp: '',
  },
  {
    station: '质检',
    status: 'started',
    operator: '',
    timestamp: '',
  },
  {
    station: '完成',
    status: 'started',
    operator: '',
    timestamp: '',
  },
];

const stationIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  订单创建: Star,
  支付完成: Star,
  量体数据确认: Scissors,
  纸样制作: Shirt,
  裁剪: Scissors,
  缝制: Shirt,
  试穿: Wrench,
  整烫: Shirt,
  质检: Star,
  完成: Star,
};

export default function OrderDetail() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order] = useState<Order>(mockOrder);
  const [timeline] = useState<WorkOrderEvent[]>(mockTimeline);

  const canBookFitting = order.status === 'fitting_pending' || order.status === 'sewing';
  const canAftersale = order.status === 'completed' || order.status === 'delivered';

  return (
    <div className="min-h-screen bg-ivory-200 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-charcoal-600 hover:text-charcoal-800 mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          返回订单列表
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-xl font-bold text-charcoal-800">
                    订单详情
                  </h1>
                  <p className="text-sm text-charcoal-500 mt-1">
                    订单号：{order.orderNo}
                  </p>
                </div>
                <StatusBadge status={order.status} size="md" />
              </div>

              <div className="text-sm text-charcoal-500 space-y-1">
                <p>
                  下单时间：
                  {formatDate(order.createdAt, 'YYYY-MM-DD HH:mm:ss')}
                </p>
                {order.paidAt && (
                  <p>
                    支付时间：
                    {formatDate(order.paidAt, 'YYYY-MM-DD HH:mm:ss')}
                  </p>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
                工单进度
              </h2>
              <div className="relative">
                <div className="absolute left-[18px] top-2 bottom-2 w-0.5 bg-charcoal-100" />

                <div className="space-y-6">
                  {timeline.map((event, index) => {
                    const isCompleted = event.status === 'completed';
                    const isCurrent = event.status === 'started' && event.timestamp;
                    const Icon = stationIcons[event.station] || Star;

                    return (
                      <div key={index} className="relative flex gap-4">
                        <div
                          className={cn(
                            'relative z-10 w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0',
                            isCompleted
                              ? 'bg-gold-500 text-white'
                              : isCurrent
                              ? 'bg-charcoal-800 text-gold-500 ring-4 ring-gold-100'
                              : 'bg-charcoal-100 text-charcoal-400'
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>

                        <div className="flex-1 pb-2">
                          <div className="flex items-center gap-2">
                            <h3
                              className={cn(
                                'font-medium',
                                isCompleted || isCurrent
                                  ? 'text-charcoal-800'
                                  : 'text-charcoal-400'
                              )}
                            >
                              {event.station}
                            </h3>
                            {isCurrent && (
                              <span className="px-2 py-0.5 bg-gold-100 text-gold-700 text-xs rounded-full">
                                进行中
                              </span>
                            )}
                          </div>

                          {event.timestamp && (
                            <p className="text-sm text-charcoal-400 mt-1">
                              {formatDate(event.timestamp, 'YYYY-MM-DD HH:mm')}
                            </p>
                          )}

                          {event.operator && (
                            <p className="text-sm text-charcoal-500 mt-1">
                              负责人：{event.operator}
                            </p>
                          )}

                          {event.notes && (
                            <p className="text-sm text-charcoal-500 mt-1 bg-ivory-100 rounded p-2">
                              {event.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
                款式配置
              </h2>
              <div className="flex gap-6">
                <div className="w-32 h-40 bg-charcoal-100 rounded-lg flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-medium text-charcoal-800 mb-3">
                    {order.styleType === 'suit' ? '定制西装' : '定制衬衫'}
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-charcoal-400">面料：</span>
                      <span className="text-charcoal-700">{order.fabricName}</span>
                    </div>
                    <div>
                      <span className="text-charcoal-400">领型：</span>
                      <span className="text-charcoal-700">
                        {order.styleConfig.collarType}
                      </span>
                    </div>
                    <div>
                      <span className="text-charcoal-400">袖型：</span>
                      <span className="text-charcoal-700">
                        {order.styleConfig.sleeveType}
                      </span>
                    </div>
                    <div>
                      <span className="text-charcoal-400">门襟：</span>
                      <span className="text-charcoal-700">
                        {order.styleConfig.placketType}
                      </span>
                    </div>
                    <div>
                      <span className="text-charcoal-400">口袋：</span>
                      <span className="text-charcoal-700">
                        {order.styleConfig.pocketType}
                      </span>
                    </div>
                    <div>
                      <span className="text-charcoal-400">纽扣：</span>
                      <span className="text-charcoal-700">
                        {order.styleConfig.buttonType}
                      </span>
                    </div>
                    {order.styleConfig.liningType && (
                      <div>
                        <span className="text-charcoal-400">里布：</span>
                        <span className="text-charcoal-700">
                          {order.styleConfig.liningType}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            {order.measurementId && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-charcoal-800">
                    量体信息
                  </h2>
                  <span className="text-sm text-charcoal-500">
                    量体方式：
                    {order.measurementMethod === 'in_store'
                      ? '到店量体'
                      : order.measurementMethod === 'home_visit'
                      ? '上门量体'
                      : '自助量体'}
                  </span>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {[
                    { label: '胸围', value: '96cm' },
                    { label: '腰围', value: '82cm' },
                    { label: '臀围', value: '94cm' },
                    { label: '肩宽', value: '44cm' },
                    { label: '衣长', value: '72cm' },
                    { label: '袖长', value: '60cm' },
                    { label: '领围', value: '39cm' },
                    { label: '上臂围', value: '30cm' },
                    { label: '手腕围', value: '17cm' },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="bg-ivory-100 rounded-lg p-3 text-center"
                    >
                      <p className="text-xs text-charcoal-500 mb-1">
                        {item.label}
                      </p>
                      <p className="font-semibold text-charcoal-800">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
                配送信息
              </h2>
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-charcoal-800">
                      {order.shippingAddress.name}
                    </span>
                    <span className="text-charcoal-500">
                      {order.shippingAddress.phone}
                    </span>
                  </div>
                  <p className="text-charcoal-600 mt-1">
                    {order.shippingAddress.province}
                    {order.shippingAddress.city}
                    {order.shippingAddress.district}
                    {order.shippingAddress.detail}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 sticky top-24">
              <h3 className="font-semibold text-charcoal-800 mb-4">订单金额</h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-charcoal-500">商品金额</span>
                  <span className="text-charcoal-800">
                    {formatPrice(order.totalAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-500">量体服务</span>
                  <span className="text-charcoal-800">免费</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-500">运费</span>
                  <span className="text-charcoal-800">免费</span>
                </div>
              </div>

              <div className="border-t border-charcoal-100 my-4" />

              <div className="flex justify-between items-center">
                <span className="text-charcoal-700 font-medium">实付金额</span>
                <span className="text-2xl font-bold text-gold-600">
                  {formatPrice(order.totalAmount)}
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {canBookFitting && (
                  <Link to={`/customer/orders/${order.id}/fitting`}>
                    <Button variant="secondary" className="w-full">
                      <Calendar className="w-4 h-4" />
                      预约试穿
                    </Button>
                  </Link>
                )}

                {canAftersale && (
                  <Link to={`/customer/orders/${order.id}/aftersale`}>
                    <Button variant="outline" className="w-full">
                      <MessageCircle className="w-4 h-4" />
                      申请售后
                    </Button>
                  </Link>
                )}

                {order.status === 'unpaid' && (
                  <Button variant="primary" className="w-full">
                    立即支付
                  </Button>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-charcoal-100">
                <h4 className="text-sm font-medium text-charcoal-700 mb-3">
                  服务保障
                </h4>
                <div className="space-y-2 text-xs text-charcoal-500">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2.5 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    品质保证
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2.5 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    30天无忧售后
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-2.5 h-2.5 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    顺丰包邮
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
