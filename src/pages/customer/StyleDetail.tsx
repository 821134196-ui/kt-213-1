import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronLeft,
  ShoppingCart,
  Heart,
  Share2,
  Check,
  Minus,
  Plus,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SimpleTabs } from '@/components/ui/Tabs';
import FabricCard from '@/components/shared/FabricCard';
import StyleOptionSelector from '@/components/shared/StyleOption';
import { formatPrice } from '@/utils/helpers';
import { useOrderStore } from '@/stores/orderStore';
import type { Fabric, StyleConfig } from '../../../shared/types';

const collarOptions = [
  { id: 'notched', name: '平驳领', price: 0 },
  { id: 'peak', name: '戗驳领', price: 200 },
  { id: 'shawl', name: '青果领', price: 300 },
  { id: 'wide', name: '宽领', price: 150 },
];

const sleeveOptions = [
  { id: 'long', name: '长袖', price: 0 },
  { id: 'short', name: '短袖', price: -100 },
  { id: 'three_quarter', name: '七分袖', price: -50 },
];

const placketOptions = [
  { id: 'single', name: '单排扣', price: 0 },
  { id: 'double', name: '双排扣', price: 300 },
  { id: 'hidden', name: '暗扣', price: 200 },
];

const pocketOptions = [
  { id: 'welt', name: '嵌线袋', price: 0 },
  { id: 'flap', name: '带盖袋', price: 100 },
  { id: 'patch', name: '贴袋', price: 50 },
  { id: 'none', name: '无袋', price: -50 },
];

const buttonOptions = [
  { id: 'resin', name: '树脂扣', price: 0 },
  { id: 'shell', name: '贝壳扣', price: 150 },
  { id: 'metal', name: '金属扣', price: 100 },
  { id: 'horn', name: '牛角扣', price: 300 },
];

const mockFabrics: Fabric[] = [
  {
    id: 'f1',
    name: '意大利纯羊毛',
    code: 'IT-WOOL-001',
    composition: '100% 美利奴羊毛',
    season: ['春秋', '冬'],
    weight: 280,
    width: 150,
    pricePerMeter: 680,
    stockMeter: 100,
    colorSwatches: [
      { name: '藏青', hex: '#1a237e' },
      { name: '深灰', hex: '#424242' },
      { name: '炭黑', hex: '#212121' },
      { name: '驼色', hex: '#8d6e63' },
    ],
    thumbnail: '',
    inStock: true,
    description: '意大利进口顶级美利奴羊毛',
    suitableStyles: ['suit', 'shirt'],
    careInstructions: ['干洗'],
    physicalParams: { shrinkage: 2, pilling: '4-5级', breathability: '良好' },
  },
  {
    id: 'f2',
    name: '英国高支棉',
    code: 'UK-COT-002',
    composition: '100% 长绒棉',
    season: ['春', '夏', '秋'],
    weight: 120,
    width: 145,
    pricePerMeter: 320,
    stockMeter: 200,
    colorSwatches: [
      { name: '白色', hex: '#ffffff' },
      { name: '浅蓝', hex: '#bbdefb' },
      { name: '粉色', hex: '#f8bbd9' },
      { name: '浅紫', hex: '#e1bee7' },
    ],
    thumbnail: '',
    inStock: true,
    description: '英国进口高支长绒棉',
    suitableStyles: ['shirt'],
    careInstructions: ['可机洗'],
    physicalParams: { shrinkage: 3, pilling: '4级', breathability: '优秀' },
  },
  {
    id: 'f3',
    name: '羊绒混纺',
    code: 'CASH-003',
    composition: '90%羊毛 10%羊绒',
    season: ['冬'],
    weight: 350,
    width: 150,
    pricePerMeter: 1280,
    stockMeter: 50,
    colorSwatches: [
      { name: '深灰', hex: '#424242' },
      { name: '藏青', hex: '#1a237e' },
      { name: '酒红', hex: '#8b0000' },
    ],
    thumbnail: '',
    inStock: true,
    description: '奢华羊绒混纺面料',
    suitableStyles: ['suit'],
    careInstructions: ['干洗'],
    physicalParams: { shrinkage: 2, pilling: '4-5级', breathability: '良好' },
  },
  {
    id: 'f4',
    name: '亚麻混纺',
    code: 'LINEN-004',
    composition: '70%亚麻 30%棉',
    season: ['夏'],
    weight: 180,
    width: 140,
    pricePerMeter: 280,
    stockMeter: 150,
    colorSwatches: [
      { name: '米色', hex: '#f5f5dc' },
      { name: '浅灰', hex: '#e0e0e0' },
      { name: '卡其', hex: '#c3b091' },
    ],
    thumbnail: '',
    inStock: true,
    description: '透气凉爽亚麻棉混纺',
    suitableStyles: ['shirt', 'suit'],
    careInstructions: ['手洗最佳'],
    physicalParams: { shrinkage: 5, pilling: '3-4级', breathability: '极佳' },
  },
];

export default function StyleDetail() {
  const { styleId } = useParams<{ styleId: string }>();
  const navigate = useNavigate();
  const { currentItem, updateStyleConfig, setFabric, addToCart, setCurrentItem } =
    useOrderStore();

  const [selectedFabric, setSelectedFabric] = useState<Fabric | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!currentItem) {
      setCurrentItem({
        id: '',
        styleType: 'suit',
        styleName: styleId || '定制款式',
        styleImage: '',
        styleConfig: {
          collarType: 'notched',
          sleeveType: 'long',
          placketType: 'single',
          pocketType: 'welt',
          buttonType: 'resin',
        },
        fabric: null,
        selectedColor: null,
        basePrice: 2999,
        fabricPrice: 0,
        quantity: 1,
      });
    }
  }, [styleId, currentItem, setCurrentItem]);

  const handleFabricSelect = (fabric: Fabric) => {
    setSelectedFabric(fabric);
    if (fabric.colorSwatches.length > 0) {
      setSelectedColor(fabric.colorSwatches[0].hex);
    }
  };

  const handleColorSelect = (hex: string) => {
    setSelectedColor(hex);
  };

  const handleAddToCart = () => {
    if (selectedFabric && selectedColor) {
      setFabric(selectedFabric, selectedColor);
    }
    addToCart();
    navigate('/customer/new-order');
  };

  const calculateTotalPrice = () => {
    if (!currentItem) return 0;
    let basePrice = currentItem.basePrice;

    const config = currentItem.styleConfig;

    const collarPrice = collarOptions.find((o) => o.id === config.collarType)?.price || 0;
    const sleevePrice = sleeveOptions.find((o) => o.id === config.sleeveType)?.price || 0;
    const placketPrice = placketOptions.find((o) => o.id === config.placketType)?.price || 0;
    const pocketPrice = pocketOptions.find((o) => o.id === config.pocketType)?.price || 0;
    const buttonPrice = buttonOptions.find((o) => o.id === config.buttonType)?.price || 0;

    const fabricPrice = selectedFabric ? selectedFabric.pricePerMeter * 2.5 : 0;

    return (basePrice + collarPrice + sleevePrice + placketPrice + pocketPrice + buttonPrice + fabricPrice) * quantity;
  };

  if (!currentItem) {
    return <div className="p-8 text-center text-charcoal-500">加载中...</div>;
  }

  const detailTab = (
    <div className="space-y-6">
      <StyleOptionSelector
        title="领型"
        options={collarOptions}
        value={currentItem.styleConfig.collarType}
        onChange={(val) => updateStyleConfig('collarType', val)}
      />

      <StyleOptionSelector
        title="袖型"
        options={sleeveOptions}
        value={currentItem.styleConfig.sleeveType}
        onChange={(val) => updateStyleConfig('sleeveType', val)}
      />

      <StyleOptionSelector
        title="门襟"
        options={placketOptions}
        value={currentItem.styleConfig.placketType}
        onChange={(val) => updateStyleConfig('placketType', val)}
      />

      <StyleOptionSelector
        title="口袋"
        options={pocketOptions}
        value={currentItem.styleConfig.pocketType}
        onChange={(val) => updateStyleConfig('pocketType', val)}
      />

      <StyleOptionSelector
        title="纽扣"
        options={buttonOptions}
        value={currentItem.styleConfig.buttonType}
        onChange={(val) => updateStyleConfig('buttonType', val)}
      />
    </div>
  );

  const fabricTab = (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {mockFabrics.map((fabric) => (
          <FabricCard
            key={fabric.id}
            fabric={fabric}
            selected={selectedFabric?.id === fabric.id}
            onSelect={handleFabricSelect}
          />
        ))}
      </div>

      {selectedFabric && (
        <Card className="p-6">
          <h4 className="font-medium text-charcoal-800 mb-4">选择颜色</h4>
          <div className="flex flex-wrap gap-3">
            {selectedFabric.colorSwatches.map((color) => (
              <button
                key={color.name}
                onClick={() => handleColorSelect(color.hex)}
                className={`relative w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                  selectedColor === color.hex
                    ? 'border-gold-500 ring-2 ring-gold-200 scale-110'
                    : 'border-charcoal-200 hover:border-charcoal-400'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {selectedColor === color.hex && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Check
                      className={`w-5 h-5 ${
                        color.hex === '#ffffff' ? 'text-charcoal-800' : 'text-white'
                      }`}
                    />
                  </div>
                )}
              </button>
            ))}
          </div>
          <p className="text-sm text-charcoal-500 mt-3">
            已选：{selectedFabric.colorSwatches.find((c) => c.hex === selectedColor)?.name}
          </p>
        </Card>
      )}
    </div>
  );

  const tabs = [
    { key: 'detail', label: '款式细节', content: detailTab },
    { key: 'fabric', label: '面料选择', content: fabricTab },
  ];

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <div className="aspect-[3/4] bg-gradient-to-br from-charcoal-100 to-charcoal-200 flex items-center justify-center">
                <span className="text-charcoal-400 text-lg">
                  {currentItem.styleName}
                </span>
              </div>
            </Card>

            <div className="flex gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-20 h-20 bg-charcoal-100 rounded-lg cursor-pointer hover:ring-2 hover:ring-gold-400 transition-all"
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-charcoal-800 mb-2">
                    {currentItem.styleName}
                  </h1>
                  <p className="text-charcoal-500">一人一版 · 量身定制</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`p-2 rounded-lg border transition-colors ${
                      isFavorite
                        ? 'border-red-300 bg-red-50 text-red-500'
                        : 'border-charcoal-200 text-charcoal-400 hover:text-red-500'
                    }`}
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={isFavorite ? 'currentColor' : 'none'}
                    />
                  </button>
                  <button className="p-2 rounded-lg border border-charcoal-200 text-charcoal-400 hover:text-charcoal-600">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gold-50 rounded-xl">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gold-600">
                    {formatPrice(calculateTotalPrice())}
                  </span>
                  <span className="text-sm text-charcoal-400 line-through">
                    {formatPrice(calculateTotalPrice() * 1.2)}
                  </span>
                </div>
                <p className="text-sm text-gold-600 mt-1">限时优惠 · 立享8折</p>
              </div>
            </div>

            <SimpleTabs tabs={tabs} defaultActiveKey="detail" />

            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-charcoal-700 font-medium">数量</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center rounded-lg border border-charcoal-200 text-charcoal-600 hover:bg-charcoal-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg border border-charcoal-200 text-charcoal-600 hover:bg-charcoal-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                variant="outline"
                size="lg"
                className="flex-1"
                onClick={() => {
                  if (selectedFabric && selectedColor) {
                    setFabric(selectedFabric, selectedColor);
                  }
                  addToCart();
                }}
              >
                <ShoppingCart className="w-5 h-5" />
                加入订单
              </Button>
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
              >
                立即下单
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-charcoal-100">
              {[
                { icon: '✂️', title: '量身定制', desc: '一人一版' },
                { icon: '🎁', title: '品质保证', desc: '30天售后' },
                { icon: '🚚', title: '免费配送', desc: '顺丰包邮' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <p className="text-sm font-medium text-charcoal-700">{item.title}</p>
                  <p className="text-xs text-charcoal-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
