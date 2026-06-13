import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Package, Clock } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SimpleTabs } from '@/components/ui/Tabs';
import StatusBadge from '@/components/shared/StatusBadge';
import { formatPrice, formatDate } from '@/utils/helpers';
import { api } from '@/utils/api';
import type { Order } from '../../../shared/types';

const filterTabs = [
  { key: 'all', label: '全部' },
  { key: 'unpaid', label: '待支付' },
  { key: 'in_production', label: '生产中' },
  { key: 'completed', label: '已完成' },
];

const mockOrders: Order[] = [
  {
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
    },
    fabricId: 'f1',
    fabricName: '意大利纯羊毛',
    measurementMethod: 'in_store',
    status: 'in_production',
    totalAmount: 3699,
    shippingAddress: {
      name: '张三',
      phone: '138****8888',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '某某街道123号',
    },
    workOrderId: 'wo1',
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    orderNo: '20240110DEF456',
    customerId: 'c1',
    customerName: '张三',
    styleType: 'shirt',
    styleConfig: {
      collarType: '温莎领',
      sleeveType: '长袖',
      placketType: '明门襟',
      pocketType: '贴袋',
      buttonType: '贝壳扣',
    },
    fabricId: 'f2',
    fabricName: '英国高支棉',
    measurementMethod: 'home_visit',
    status: 'completed',
    totalAmount: 899,
    paidAt: '2024-01-10T11:00:00Z',
    shippingAddress: {
      name: '张三',
      phone: '138****8888',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '某某街道123号',
    },
    workOrderId: 'wo2',
    createdAt: '2024-01-10T09:00:00Z',
  },
  {
    id: '3',
    orderNo: '20240118GHI789',
    customerId: 'c1',
    customerName: '张三',
    styleType: 'suit',
    styleConfig: {
      collarType: '戗驳领',
      sleeveType: '长袖',
      placketType: '双排扣',
      pocketType: '带盖袋',
      buttonType: '牛角扣',
    },
    fabricId: 'f3',
    fabricName: '羊绒混纺',
    measurementMethod: 'in_store',
    status: 'unpaid',
    totalAmount: 5299,
    shippingAddress: {
      name: '张三',
      phone: '138****8888',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '某某街道123号',
    },
    createdAt: '2024-01-18T14:00:00Z',
  },
];

const progressStages = [
  { key: 'unpaid', label: '待支付', percentage: 10 },
  { key: 'paid', label: '已支付', percentage: 20 },
  { key: 'cutting', label: '裁剪中', percentage: 35 },
  { key: 'sewing', label: '缝制中', percentage: 55 },
  { key: 'fitting_pending', label: '待试穿', percentage: 70 },
  { key: 'fitting_in_progress', label: '试穿中', percentage: 80 },
  { key: 'ironing', label: '整烫中', percentage: 88 },
  { key: 'qc', label: '质检中', percentage: 95 },
  { key: 'completed', label: '已完成', percentage: 100 },
];

function getProgressPercentage(status: string): number {
  const stage = progressStages.find((s) => s.key === status);
  return stage?.percentage || 50;
}

export default function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setOrders(mockOrders);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders =
    activeFilter === 'all'
      ? orders
      : orders.filter((order) => order.status === activeFilter);

  const OrderCard = ({ order }: { order: Order }) => {
    const progress = getProgressPercentage(order.status);

    return (
      <Link to={`/customer/orders/${order.id}`}>
        <Card className="p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-sm text-charcoal-500">订单号：</span>
              <span className="text-sm font-mono text-charcoal-700">
                {order.orderNo}
              </span>
            </div>
            <StatusBadge status={order.status} size="sm" />
          </div>

          <div className="flex gap-4">
            <div className="w-20 h-24 bg-charcoal-100 rounded flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-charcoal-800 truncate">
                {order.styleType === 'suit' ? '西装' : '衬衫'} - {order.fabricName}
              </h3>
              <p className="text-sm text-charcoal-400 mt-1 line-clamp-2">
                {order.styleConfig.collarType} / {order.styleConfig.sleeveType} /{' '}
                {order.styleConfig.placketType}
              </p>
              <p className="text-gold-600 font-semibold mt-2">
                {formatPrice(order.totalAmount)}
              </p>
            </div>
          </div>

          {order.status !== 'unpaid' && order.status !== 'completed' && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-charcoal-500 mb-1.5">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  生产进度
                </span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 bg-charcoal-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-gold-400 to-gold-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-charcoal-100">
            <span className="text-xs text-charcoal-400">
              {formatDate(order.createdAt, 'YYYY-MM-DD HH:mm')}
            </span>
            <div className="flex items-center gap-1 text-gold-600 text-sm font-medium">
              查看详情
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </Card>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-ivory-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-charcoal-800">我的订单</h1>
          <div className="flex items-center gap-2 text-charcoal-500">
            <Package className="w-5 h-5" />
            <span>共 {orders.length} 个订单</span>
          </div>
        </div>

        <Card className="mb-6">
          <SimpleTabs
            tabs={filterTabs.map((tab) => ({
              ...tab,
              content: <></>,
            }))}
            defaultActiveKey="all"
            onChange={setActiveFilter}
            tabClassName="px-6"
          />
        </Card>

        {loading ? (
          <div className="text-center py-12 text-charcoal-400">加载中...</div>
        ) : filteredOrders.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="w-16 h-16 text-charcoal-200 mx-auto mb-4" />
            <p className="text-charcoal-500 mb-4">暂无订单</p>
            <Link to="/customer">
              <Button variant="primary">去逛逛</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
