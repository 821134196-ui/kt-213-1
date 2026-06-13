import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Upload,
  X,
  Image as ImageIcon,
  Wrench,
  Scissors,
  RefreshCw,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const aftersaleTypes = [
  {
    id: 'alteration',
    title: '修改',
    description: '尺寸不合身，需要调整大小',
    icon: Wrench,
  },
  {
    id: 'repair',
    title: '返修',
    description: '服装出现质量问题',
    icon: Scissors,
  },
  {
    id: 'remake',
    title: '重做',
    description: '款式不满意，重新制作',
    icon: RefreshCw,
  },
];

const problemTypes = [
  { id: 'size', label: '尺寸问题', category: 'alteration' },
  { id: 'shoulder', label: '肩部不合', category: 'alteration' },
  { id: 'sleeve', label: '袖长问题', category: 'alteration' },
  { id: 'hem', label: '衣长问题', category: 'alteration' },
  { id: 'stitch', label: '开线脱线', category: 'repair' },
  { id: 'button', label: '纽扣损坏', category: 'repair' },
  { id: 'fabric', label: '面料问题', category: 'repair' },
  { id: 'style', label: '款式不符', category: 'remake' },
  { id: 'color', label: '颜色不符', category: 'remake' },
  { id: 'other', label: '其他问题', category: 'all' },
];

export default function AftersalePage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedProblems, setSelectedProblems] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTypeSelect = (typeId: string) => {
    setSelectedType(typeId);
    setSelectedProblems([]);
  };

  const toggleProblem = (problemId: string) => {
    setSelectedProblems((prev) =>
      prev.includes(problemId)
        ? prev.filter((p) => p !== problemId)
        : [...prev, problemId]
    );
  };

  const handleImageUpload = () => {
    const mockImages = [
      `https://picsum.photos/200/200?random=${Date.now()}`,
    ];
    setImages((prev) => [...prev, ...mockImages].slice(0, 6));
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const filteredProblems = problemTypes.filter(
    (p) => p.category === selectedType || p.category === 'all'
  );

  const canSubmit =
    selectedType && selectedProblems.length > 0 && description.trim().length > 0;

  const handleSubmit = async () => {
    if (!canSubmit) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    navigate(`/customer/orders/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-ivory-200 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-charcoal-600 hover:text-charcoal-800 mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          返回订单详情
        </button>

        <h1 className="text-2xl font-bold text-charcoal-800 mb-6">申请售后</h1>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
              问题类型
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {aftersaleTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedType === type.id;
                return (
                  <div
                    key={type.id}
                    onClick={() => handleTypeSelect(type.id)}
                    className={cn(
                      'p-4 rounded-xl border-2 cursor-pointer transition-all text-center',
                      isSelected
                        ? 'border-gold-500 bg-gold-50'
                        : 'border-charcoal-200 hover:border-gold-300'
                    )}
                  >
                    <div
                      className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3',
                        isSelected ? 'bg-gold-500 text-white' : 'bg-charcoal-100 text-charcoal-500'
                      )}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3
                      className={cn(
                        'font-medium',
                        isSelected ? 'text-charcoal-800' : 'text-charcoal-700'
                      )}
                    >
                      {type.title}
                    </h3>
                    <p className="text-xs text-charcoal-500 mt-1">
                      {type.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Card>

          {selectedType && (
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
                具体问题
              </h2>
              <div className="flex flex-wrap gap-2">
                {filteredProblems.map((problem) => {
                  const isSelected = selectedProblems.includes(problem.id);
                  return (
                    <button
                      key={problem.id}
                      onClick={() => toggleProblem(problem.id)}
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                        isSelected
                          ? 'bg-gold-500 text-white'
                          : 'bg-ivory-100 text-charcoal-700 hover:bg-gold-100 hover:text-gold-700'
                      )}
                    >
                      {problem.label}
                    </button>
                  );
                })}
              </div>
            </Card>
          )}

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
              问题描述
            </h2>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="请详细描述您遇到的问题，以便我们更好地为您解决..."
              className="w-full h-32 px-4 py-3 rounded-lg border border-charcoal-200 text-charcoal-800 placeholder-charcoal-300 resize-none focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400 transition-all"
            />
            <p className="text-xs text-charcoal-400 mt-2 text-right">
              {description.length}/500
            </p>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
              上传图片
            </h2>
            <p className="text-sm text-charcoal-500 mb-4">
              请上传问题部位的照片，最多6张
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg overflow-hidden bg-charcoal-100"
                >
                  <img
                    src={image}
                    alt={`上传图片 ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {images.length < 6 && (
                <button
                  onClick={handleImageUpload}
                  className="aspect-square rounded-lg border-2 border-dashed border-charcoal-200 flex flex-col items-center justify-center text-charcoal-400 hover:border-gold-400 hover:text-gold-500 transition-colors"
                >
                  <Upload className="w-6 h-6 mb-1" />
                  <span className="text-xs">添加图片</span>
                </button>
              )}
            </div>
          </Card>

          <Card className="p-6 bg-ivory-100">
            <h3 className="font-medium text-charcoal-800 mb-3">售后说明</h3>
            <ul className="space-y-2 text-sm text-charcoal-500">
              <li className="flex items-start gap-2">
                <span className="text-gold-500 mt-0.5">•</span>
                我们承诺30天无忧售后，如有任何问题请及时联系我们
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500 mt-0.5">•</span>
                修改服务通常需要7-10个工作日
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500 mt-0.5">•</span>
                返修/重做需先由专业人员评估后确认
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-500 mt-0.5">•</span>
                如有疑问可联系客服：400-888-8888
              </li>
            </ul>
          </Card>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleSubmit}
            isLoading={isSubmitting}
            disabled={!canSubmit}
          >
            提交申请
          </Button>
        </div>
      </div>
    </div>
  );
}
