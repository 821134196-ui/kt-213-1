import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  MapPin,
  Truck,
  Ruler,
  Home,
  CreditCard,
  Plus,
  Trash2,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import StepIndicator from '@/components/ui/StepIndicator';
import { formatPrice } from '@/utils/helpers';
import { useOrderStore } from '@/stores/orderStore';
import type { MeasurementMethod, ShippingAddress } from '../../../shared/types';
import { cn } from '@/lib/utils';

const steps = [
  { label: '款式确认', description: '核对配置' },
  { label: '量体方式', description: '选择方式' },
  { label: '配送信息', description: '填写地址' },
  { label: '支付', description: '完成订单' },
];

const measurementMethods = [
  {
    id: 'in_store' as MeasurementMethod,
    title: '到店量体',
    description: '前往门店，专业裁缝师一对一服务',
    icon: Home,
    price: 0,
    tag: '推荐',
  },
  {
    id: 'home_visit' as MeasurementMethod,
    title: '上门量体',
    description: '预约时间，裁缝师上门服务',
    icon: Truck,
    price: 200,
    tag: '便捷',
  },
  {
    id: 'self_guide' as MeasurementMethod,
    title: '自助量体',
    description: '按照视频指引，自行测量数据',
    icon: Ruler,
    price: 0,
    tag: '免费',
  },
];

export default function NewOrder() {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    measurementMethod,
    setMeasurementMethod,
    shippingAddress,
    setShippingAddress,
    getTotalPrice,
  } = useOrderStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [addressForm, setAddressForm] = useState<ShippingAddress>({
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleMethodSelect = (method: MeasurementMethod) => {
    setMeasurementMethod(method);
  };

  const handleAddressChange = (field: keyof ShippingAddress, value: string) => {
    setAddressForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveAddress = () => {
    setShippingAddress(addressForm);
    handleNext();
  };

  const handleSubmitOrder = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    navigate('/customer/orders');
  };

  const totalPrice = getTotalPrice();
  const measurementPrice = measurementMethods.find(
    (m) => m.id === measurementMethod
  )?.price || 0;
  const finalPrice = totalPrice + measurementPrice;

  const OrderSummary = () => (
    <Card className="sticky top-24">
      <div className="p-6 border-b border-charcoal-100">
        <h3 className="font-semibold text-charcoal-800">订单摘要</h3>
      </div>
      <div className="p-6 space-y-4">
        {cartItems.length === 0 ? (
          <p className="text-center text-charcoal-400 py-8">购物车是空的</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="w-16 h-20 bg-charcoal-100 rounded flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-charcoal-800 text-sm truncate">
                    {item.styleName}
                  </h4>
                  <p className="text-xs text-charcoal-400 mt-1">
                    {item.fabric?.name || '未选面料'}
                  </p>
                  <p className="text-gold-600 font-semibold text-sm mt-2">
                    {formatPrice(item.basePrice + item.fabricPrice)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-charcoal-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}

            <div className="border-t border-charcoal-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-charcoal-500">商品小计</span>
                <span className="text-charcoal-800">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-charcoal-500">量体服务</span>
                <span className="text-charcoal-800">
                  {measurementPrice === 0 ? '免费' : formatPrice(measurementPrice)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-charcoal-500">运费</span>
                <span className="text-charcoal-800">免费</span>
              </div>
            </div>

            <div className="border-t border-charcoal-100 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-charcoal-700 font-medium">合计</span>
                <span className="text-2xl font-bold text-gold-600">
                  {formatPrice(finalPrice)}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-charcoal-800">确认款式配置</h2>
            {cartItems.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-charcoal-400 mb-4">您还没有选择款式</p>
                <Button variant="primary" onClick={() => navigate('/customer')}>
                  去选择款式
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className="p-4">
                    <div className="flex gap-4">
                      <div className="w-24 h-32 bg-charcoal-100 rounded flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-charcoal-800">
                          {item.styleName}
                        </h3>
                        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-charcoal-400">领型：</span>
                            <span className="text-charcoal-600">
                              {item.styleConfig.collarType || '-'}
                            </span>
                          </div>
                          <div>
                            <span className="text-charcoal-400">袖型：</span>
                            <span className="text-charcoal-600">
                              {item.styleConfig.sleeveType || '-'}
                            </span>
                          </div>
                          <div>
                            <span className="text-charcoal-400">门襟：</span>
                            <span className="text-charcoal-600">
                              {item.styleConfig.placketType || '-'}
                            </span>
                          </div>
                          <div>
                            <span className="text-charcoal-400">面料：</span>
                            <span className="text-charcoal-600">
                              {item.fabric?.name || '-'}
                            </span>
                          </div>
                        </div>
                        <p className="text-gold-600 font-semibold mt-3">
                          {formatPrice(item.basePrice + item.fabricPrice)}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
                <Button
                  variant="outline"
                  onClick={() => navigate('/customer')}
                  className="w-full"
                >
                  <Plus className="w-4 h-4" />
                  继续添加款式
                </Button>
              </div>
            )}
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-charcoal-800">选择量体方式</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {measurementMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = measurementMethod === method.id;
                return (
                  <Card
                    key={method.id}
                    className={cn(
                      'p-6 cursor-pointer transition-all duration-300',
                      isSelected
                        ? 'ring-2 ring-gold-500 border-gold-500 bg-gold-50/50'
                        : 'hover:shadow-lg hover:-translate-y-1'
                    )}
                    onClick={() => handleMethodSelect(method.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-gold-600" />
                      </div>
                      <span className="px-2 py-0.5 bg-gold-100 text-gold-700 text-xs rounded-full">
                        {method.tag}
                      </span>
                    </div>
                    <h3 className="font-semibold text-charcoal-800 mb-1">
                      {method.title}
                    </h3>
                    <p className="text-sm text-charcoal-500 mb-3">{method.description}</p>
                    <p className="text-gold-600 font-semibold">
                      {method.price === 0 ? '免费' : formatPrice(method.price)}
                    </p>
                    {isSelected && (
                      <div className="mt-4 flex items-center gap-2 text-gold-600 text-sm">
                        <div className="w-5 h-5 rounded-full bg-gold-500 flex items-center justify-center">
                          <svg
                            className="w-3 h-3 text-white"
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
                        已选择
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-charcoal-800">配送信息</h2>
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="收货人姓名"
                  placeholder="请输入姓名"
                  value={addressForm.name}
                  onChange={(e) => handleAddressChange('name', e.target.value)}
                />
                <Input
                  label="手机号"
                  placeholder="请输入手机号"
                  value={addressForm.phone}
                  onChange={(e) => handleAddressChange('phone', e.target.value)}
                />
                <Input
                  label="省份"
                  placeholder="请输入省份"
                  value={addressForm.province}
                  onChange={(e) => handleAddressChange('province', e.target.value)}
                />
                <Input
                  label="城市"
                  placeholder="请输入城市"
                  value={addressForm.city}
                  onChange={(e) => handleAddressChange('city', e.target.value)}
                />
                <Input
                  label="区县"
                  placeholder="请输入区县"
                  value={addressForm.district}
                  onChange={(e) => handleAddressChange('district', e.target.value)}
                />
                <div className="md:col-span-2">
                  <Input
                    label="详细地址"
                    placeholder="请输入详细地址"
                    value={addressForm.detail}
                    onChange={(e) => handleAddressChange('detail', e.target.value)}
                  />
                </div>
              </div>
            </Card>

            {shippingAddress && (
              <Card className="p-4 bg-gold-50 border-gold-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-600 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-charcoal-800">
                        {shippingAddress.name}
                      </span>
                      <span className="text-charcoal-500">{shippingAddress.phone}</span>
                    </div>
                    <p className="text-sm text-charcoal-600 mt-1">
                      {shippingAddress.province} {shippingAddress.city}{' '}
                      {shippingAddress.district} {shippingAddress.detail}
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-charcoal-800">确认支付</h2>

            <Card className="p-6">
              <h3 className="font-medium text-charcoal-800 mb-4">支付方式</h3>
              <div className="space-y-3">
                {[
                  { id: 'alipay', name: '支付宝', desc: '推荐使用' },
                  { id: 'wechat', name: '微信支付', desc: '微信扫码支付' },
                  { id: 'sandbox', name: '沙箱支付', desc: '测试使用' },
                ].map((method) => (
                  <div
                    key={method.id}
                    className="flex items-center justify-between p-4 border border-charcoal-200 rounded-lg cursor-pointer hover:border-gold-400 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-charcoal-100 flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-charcoal-500" />
                      </div>
                      <div>
                        <p className="font-medium text-charcoal-800">{method.name}</p>
                        <p className="text-xs text-charcoal-400">{method.desc}</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-gold-500 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-gold-500" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-gold-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-charcoal-600">订单金额</span>
                <span className="text-charcoal-800">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-charcoal-600">服务费用</span>
                <span className="text-charcoal-800">
                  {measurementPrice === 0 ? '免费' : formatPrice(measurementPrice)}
                </span>
              </div>
              <div className="border-t border-gold-200 my-3" />
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-charcoal-800">应付金额</span>
                <span className="text-3xl font-bold text-gold-600">
                  {formatPrice(finalPrice)}
                </span>
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return cartItems.length > 0;
      case 1:
        return !!measurementMethod;
      case 2:
        return (
          addressForm.name &&
          addressForm.phone &&
          addressForm.province &&
          addressForm.city &&
          addressForm.district &&
          addressForm.detail
        );
      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-ivory-200 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-charcoal-600 hover:text-charcoal-800 mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          返回
        </button>

        <div className="mb-8">
          <StepIndicator steps={steps} currentStep={currentStep} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-6 mb-6">{renderStepContent()}</Card>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={currentStep === 0}
              >
                上一步
              </Button>

              {currentStep < steps.length - 1 ? (
                <Button
                  variant="primary"
                  onClick={currentStep === 2 ? handleSaveAddress : handleNext}
                  disabled={!canProceed()}
                >
                  下一步
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  onClick={handleSubmitOrder}
                  isLoading={isSubmitting}
                  disabled={!canProceed()}
                >
                  提交订单
                </Button>
              )}
            </div>
          </div>

          <div>
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
