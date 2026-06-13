import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { SimpleTabs } from '@/components/ui/Tabs';
import FabricCard from '@/components/shared/FabricCard';
import { formatPrice } from '@/utils/helpers';
import { useOrderStore, defaultStyleConfig } from '@/stores/orderStore';
import type { Fabric, StyleType } from '../../../shared/types';

const heroImages = [
  {
    id: 1,
    title: '匠心定制',
    subtitle: '专属于您的西装艺术',
    description: '传承经典工艺，每一针每一线都彰显品质',
    gradient: 'from-charcoal-900/80 to-charcoal-800/40',
  },
  {
    id: 2,
    title: '精选面料',
    subtitle: '全球优质面料供应商',
    description: '意大利、英国进口面料，舒适透气，品质卓越',
    gradient: 'from-charcoal-900/80 to-charcoal-800/40',
  },
  {
    id: 3,
    title: '专业量体',
    subtitle: '一对一专属服务',
    description: '资深裁缝师上门服务，精准测量每个细节',
    gradient: 'from-charcoal-900/80 to-charcoal-800/40',
  },
];

const styleCategories = [
  {
    type: 'suit' as StyleType,
    name: '西装',
    description: '商务正装、休闲西装',
    styles: [
      {
        id: 'suit-classic',
        name: '经典平驳领',
        price: 2999,
        image: '',
        tag: '热销',
      },
      {
        id: 'suit-peak',
        name: '戗驳领西装',
        price: 3299,
        image: '',
        tag: '新品',
      },
      {
        id: 'suit-double',
        name: '双排扣西装',
        price: 3599,
        image: '',
        tag: '',
      },
      {
        id: 'suit-casual',
        name: '休闲单西',
        price: 2499,
        image: '',
        tag: '推荐',
      },
    ],
  },
  {
    type: 'shirt' as StyleType,
    name: '衬衫',
    description: '正装衬衫、休闲衬衫',
    styles: [
      {
        id: 'shirt-classic',
        name: '经典正装衬衫',
        price: 599,
        image: '',
        tag: '热销',
      },
      {
        id: 'shirt-spread',
        name: '温莎领衬衫',
        price: 699,
        image: '',
        tag: '',
      },
      {
        id: 'shirt-casual',
        name: '休闲衬衫',
        price: 499,
        image: '',
        tag: '新品',
      },
      {
        id: 'shirt-french',
        name: '法式袖口衬衫',
        price: 799,
        image: '',
        tag: '',
      },
    ],
  },
];

const hotFabrics: Fabric[] = [
  {
    id: 'fabric-1',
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
    description: '意大利进口顶级美利奴羊毛，手感细腻，垂坠感强',
    suitableStyles: ['suit', 'shirt'],
    careInstructions: ['干洗', '低温熨烫', '悬挂存放'],
    physicalParams: {
      shrinkage: 2,
      pilling: '4-5级',
      breathability: '良好',
    },
  },
  {
    id: 'fabric-2',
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
    description: '英国进口高支长绒棉，透气舒适，光泽柔和',
    suitableStyles: ['shirt'],
    careInstructions: ['可机洗', '中温熨烫', '避免暴晒'],
    physicalParams: {
      shrinkage: 3,
      pilling: '4级',
      breathability: '优秀',
    },
  },
  {
    id: 'fabric-3',
    name: '亚麻混纺',
    code: 'LINEN-003',
    composition: '70% 亚麻 30% 棉',
    season: ['夏'],
    weight: 180,
    width: 140,
    pricePerMeter: 280,
    stockMeter: 150,
    colorSwatches: [
      { name: '米色', hex: '#f5f5dc' },
      { name: '浅灰', hex: '#e0e0e0' },
      { name: '卡其', hex: '#c3b091' },
      { name: '白色', hex: '#ffffff' },
    ],
    thumbnail: '',
    inStock: true,
    description: '亚麻棉混纺，透气凉爽，适合夏季穿着',
    suitableStyles: ['shirt', 'suit'],
    careInstructions: ['手洗最佳', '低温熨烫', '自然晾干'],
    physicalParams: {
      shrinkage: 5,
      pilling: '3-4级',
      breathability: '极佳',
    },
  },
  {
    id: 'fabric-4',
    name: '羊绒混纺',
    code: 'CASHMERE-004',
    composition: '90% 羊毛 10% 羊绒',
    season: ['冬'],
    weight: 350,
    width: 150,
    pricePerMeter: 1280,
    stockMeter: 50,
    colorSwatches: [
      { name: '深灰', hex: '#424242' },
      { name: '藏青', hex: '#1a237e' },
      { name: '酒红', hex: '#8b0000' },
      { name: '墨绿', hex: '#1b5e20' },
    ],
    thumbnail: '',
    inStock: true,
    description: '添加羊绒成分，保暖奢华，手感柔软',
    suitableStyles: ['suit'],
    careInstructions: ['干洗', '低温熨烫', '平铺存放'],
    physicalParams: {
      shrinkage: 2,
      pilling: '4-5级',
      breathability: '良好',
    },
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState<'suit' | 'shirt'>('suit');
  const navigate = useNavigate();
  const { setCurrentItem } = useOrderStore();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleStyleClick = (style: {
    id: string;
    name: string;
    price: number;
    image: string;
    type: StyleType;
  }) => {
    setCurrentItem({
      id: '',
      styleType: style.type,
      styleName: style.name,
      styleImage: style.image,
      styleConfig: { ...defaultStyleConfig },
      fabric: null,
      selectedColor: null,
      basePrice: style.price,
      fabricPrice: 0,
      quantity: 1,
    });
    navigate(`/customer/style/${style.id}`);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const currentCategory = styleCategories.find((c) => c.type === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {heroImages.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 to-charcoal-700" />
            <div className={`absolute inset-0 bg-gradient-to-t ${slide.gradient}`} />
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-gold-500" />
                    <span className="text-gold-500 text-sm font-medium">
                      {slide.subtitle}
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                    {slide.title}
                  </h1>
                  <p className="text-lg text-charcoal-200 mb-8">
                    {slide.description}
                  </p>
                  <div className="flex gap-4">
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => setActiveCategory('suit')}
                    >
                      开始定制
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      了解更多
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-gold-500'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Style Categories */}
      <section className="py-16 bg-ivory-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-charcoal-800 mb-3">
              精选款式
            </h2>
            <p className="text-charcoal-500">选择您喜欢的款式，开启定制之旅</p>
          </div>

          <div className="flex justify-center gap-4 mb-10">
            {styleCategories.map((category) => (
              <button
                key={category.type}
                onClick={() => setActiveCategory(category.type)}
                className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeCategory === category.type
                    ? 'bg-charcoal-800 text-gold-500 shadow-lg'
                    : 'bg-white text-charcoal-600 hover:bg-charcoal-50 border border-charcoal-200'
                }`}
              >
                {category.name}
                <span className="block text-xs mt-0.5 opacity-75">
                  {category.description}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {currentCategory?.styles.map((style) => (
              <Card
                key={style.id}
                hoverable
                className="group overflow-hidden"
                onClick={() =>
                  handleStyleClick({ ...style, type: activeCategory })
                }
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-charcoal-100 to-charcoal-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-charcoal-300 text-sm">
                      {style.name}
                    </span>
                  </div>
                  {style.tag && (
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 bg-gold-500 text-charcoal-800 text-xs font-medium rounded">
                        {style.tag}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-charcoal-800/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium">
                      查看详情 →
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-charcoal-800 mb-1">
                    {style.name}
                  </h3>
                  <p className="text-gold-600 font-semibold">
                    {formatPrice(style.price)}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Fabrics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-charcoal-800 mb-3">
                热门面料
              </h2>
              <p className="text-charcoal-500">精选全球优质面料，品质保证</p>
            </div>
            <Link
              to="#"
              className="text-gold-600 hover:text-gold-500 font-medium flex items-center gap-1"
            >
              查看全部
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {hotFabrics.map((fabric) => (
              <FabricCard key={fabric.id} fabric={fabric} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-charcoal-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: '专属定制',
                description: '一人一版，完全按照您的身材数据定制',
                icon: '👔',
              },
              {
                title: '品质保证',
                description: '精选面料，匠心工艺，30天无忧售后',
                icon: '✨',
              },
              {
                title: '专业服务',
                description: '资深裁缝师一对一服务，免费上门量体',
                icon: '🎯',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-xl bg-charcoal-700/50 backdrop-blur-sm"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gold-500 mb-2">
                  {feature.title}
                </h3>
                <p className="text-charcoal-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
