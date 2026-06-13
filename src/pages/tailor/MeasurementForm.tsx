import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  Save,
  Send,
  Upload,
  X,
  Camera,
  Tag,
  FileText,
  ArrowLeft,
} from 'lucide-react';
import MeasurementInput from '@/components/shared/MeasurementInput';
import { cn } from '@/lib/utils';
import type { MeasurementData } from '../../../shared/types';

interface CollapsibleSectionProps {
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  count?: number;
}

function CollapsibleSection({
  title,
  icon,
  isOpen,
  onToggle,
  children,
  count,
}: CollapsibleSectionProps) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-800/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center text-[#C9A96E]">
            {icon}
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-white">{title}</h3>
            {count && (
              <p className="text-xs text-gray-500">{count} 项尺寸</p>
            )}
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>
      {isOpen && (
        <div className="border-t border-gray-800 p-4">
          {children}
        </div>
      )}
    </div>
  );
}

interface BodyTypeTagProps {
  label: string;
  value: string;
  selected: boolean;
  onClick: () => void;
}

function BodyTypeTag({ label, selected, onClick }: BodyTypeTagProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-lg text-sm font-medium transition-all border',
        selected
          ? 'bg-[#C9A96E] text-[#1C1C1E] border-[#C9A96E]'
          : 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600 hover:text-gray-300'
      )}
    >
      {label}
    </button>
  );
}

interface PhotoUploadProps {
  photos: string[];
  onAdd: () => void;
  onRemove: (index: number) => void;
}

function PhotoUpload({ photos, onAdd, onRemove }: PhotoUploadProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Camera className="w-5 h-5 text-gray-400" />
        <span className="text-sm font-medium text-gray-300">量体照片</span>
        <span className="text-xs text-gray-500">({photos.length}/6)</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="relative aspect-square rounded-lg border border-gray-700 bg-gray-800 overflow-hidden"
          >
            <img
              src={photo}
              alt={`照片 ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => onRemove(index)}
              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        {photos.length < 6 && (
          <button
            onClick={onAdd}
            className="aspect-square rounded-lg border-2 border-dashed border-gray-700 bg-gray-800/50 flex flex-col items-center justify-center gap-2 text-gray-500 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
          >
            <Upload className="w-6 h-6" />
            <span className="text-xs">添加照片</span>
          </button>
        )}
      </div>
    </div>
  );
}

const upperBodyMeasurements = [
  { key: 'neckCircumference', label: '领围' },
  { key: 'shoulderWidth', label: '肩宽' },
  { key: 'chestCircumference', label: '胸围' },
  { key: 'bellyCircumference', label: '腹围' },
  { key: 'waistCircumference', label: '腰围' },
  { key: 'backLength', label: '背长' },
  { key: 'frontLength', label: '前长' },
  { key: 'armLength', label: '袖长' },
  { key: 'upperArmCircumference', label: '上臂围' },
  { key: 'wristCircumference', label: '手腕围' },
  { key: 'bicepsCircumference', label: '肱二头肌围' },
  { key: 'elbowCircumference', label: '肘围' },
  { key: 'shoulderSlope', label: '肩斜度' },
  { key: 'acrossBack', label: '横背宽' },
  { key: 'acrossFront', label: '横胸宽' },
];

const lowerBodyMeasurements = [
  { key: 'hipCircumference', label: '臀围' },
  { key: 'thighCircumference', label: '大腿围' },
  { key: 'kneeCircumference', label: '膝盖围' },
  { key: 'calfCircumference', label: '小腿围' },
  { key: 'ankleCircumference', label: '脚踝围' },
  { key: 'outseamLength', label: '外长' },
  { key: 'inseamLength', label: '内长' },
  { key: 'riseLength', label: '立裆深' },
];

const detailMeasurements = [
  { key: 'armholeDepth', label: '袖窿深' },
  { key: 'armholeCircumference', label: '袖窿围' },
  { key: 'collarStandHeight', label: '领座高' },
  { key: 'collarSpread', label: '领阔' },
  { key: 'shirtLength', label: '衬衫长' },
  { key: 'cuffCircumference', label: '袖口围' },
  { key: 'jacketLength', label: '西装长' },
];

const shoulderTypes = [
  { value: 'normal', label: '正常肩' },
  { value: 'sloping', label: '溜肩' },
  { value: 'square', label: '耸肩' },
  { value: 'forward', label: '前伸肩' },
];

const chestTypes = [
  { value: 'normal', label: '正常胸' },
  { value: 'prominent', label: '鸡胸' },
  { value: 'flat', label: '平胸' },
];

const backTypes = [
  { value: 'normal', label: '正常背' },
  { value: 'hunched', label: '驼背' },
  { value: 'flat', label: '平板背' },
];

const bellyTypes = [
  { value: 'normal', label: '正常腹' },
  { value: 'prominent', label: '凸肚' },
  { value: 'flat', label: '扁肚' },
];

const postureTypes = [
  { value: 'normal', label: '正常姿势' },
  { value: 'forward', label: '前倾' },
  { value: 'backward', label: '后仰' },
];

const referenceData: Record<string, number> = {
  neckCircumference: 38,
  shoulderWidth: 44,
  chestCircumference: 96,
  bellyCircumference: 90,
  waistCircumference: 84,
  backLength: 43,
  frontLength: 45,
  armLength: 58,
  upperArmCircumference: 28,
  wristCircumference: 17,
  bicepsCircumference: 30,
  elbowCircumference: 26,
  shoulderSlope: 20,
  acrossBack: 38,
  acrossFront: 36,
  hipCircumference: 94,
  thighCircumference: 56,
  kneeCircumference: 38,
  calfCircumference: 36,
  ankleCircumference: 24,
  outseamLength: 102,
  inseamLength: 78,
  riseLength: 28,
  armholeDepth: 22,
  armholeCircumference: 40,
  collarStandHeight: 3.5,
  collarSpread: 8,
  shirtLength: 72,
  cuffCircumference: 22,
  jacketLength: 74,
};

const specialTags = [
  '高低肩',
  '长短腿',
  '脊柱侧弯',
  '含胸',
  '挺腹',
  '瘦长体型',
  '矮胖体型',
  '肌肉发达',
];

export default function MeasurementForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = id !== 'new';

  const [sections, setSections] = useState({
    upper: true,
    lower: false,
    detail: false,
    bodyType: false,
  });

  const [formData, setFormData] = useState<Partial<MeasurementData>>({
    shoulderType: 'normal',
    chestType: 'normal',
    backType: 'normal',
    bellyType: 'normal',
    postureType: 'normal',
  });

  const [notes, setNotes] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const toggleSection = (section: keyof typeof sections) => {
    setSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleMeasurementChange = (key: string, value: number | '') => {
    setFormData((prev) => ({
      ...prev,
      [key]: value === '' ? undefined : value,
    }));
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddPhoto = () => {
    const mockPhoto = `https://picsum.photos/200/200?random=${Date.now()}`;
    setPhotos((prev) => [...prev, mockPhoto]);
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async (submit: boolean) => {
    setSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('保存数据:', { formData, notes, selectedTags, photos });
      if (submit) {
        navigate('/tailor');
      }
    } catch (error) {
      console.error('保存失败:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* 顶部操作栏 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">
              {isEdit ? '编辑量体数据' : '新建量体数据'}
            </h1>
            <p className="text-sm text-gray-500">
              订单号: ORD20240115001 · 客户: 王先生
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            保存草稿
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-[#C9A96E] text-[#1C1C1E] font-medium rounded-lg hover:bg-[#d4b87a] transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            提交审核
          </button>
        </div>
      </div>

      {/* 折叠面板区域 */}
      <div className="space-y-4">
        {/* 上装尺寸 */}
        <CollapsibleSection
          title="上装尺寸"
          icon={<span className="text-lg">👔</span>}
          isOpen={sections.upper}
          onToggle={() => toggleSection('upper')}
          count={15}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {upperBodyMeasurements.map((item) => (
              <MeasurementInput
                key={item.key}
                label={item.label}
                value={
                  (formData as Record<string, number | undefined>)[item.key] ??
                  ''
                }
                onChange={(val) => handleMeasurementChange(item.key, val)}
                referenceValue={referenceData[item.key]}
              />
            ))}
          </div>
        </CollapsibleSection>

        {/* 下装尺寸 */}
        <CollapsibleSection
          title="下装尺寸"
          icon={<span className="text-lg">👖</span>}
          isOpen={sections.lower}
          onToggle={() => toggleSection('lower')}
          count={8}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {lowerBodyMeasurements.map((item) => (
              <MeasurementInput
                key={item.key}
                label={item.label}
                value={
                  (formData as Record<string, number | undefined>)[item.key] ??
                  ''
                }
                onChange={(val) => handleMeasurementChange(item.key, val)}
                referenceValue={referenceData[item.key]}
              />
            ))}
          </div>
        </CollapsibleSection>

        {/* 细节尺寸 */}
        <CollapsibleSection
          title="细节尺寸"
          icon={<span className="text-lg">📏</span>}
          isOpen={sections.detail}
          onToggle={() => toggleSection('detail')}
          count={7}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {detailMeasurements.map((item) => (
              <MeasurementInput
                key={item.key}
                label={item.label}
                value={
                  (formData as Record<string, number | undefined>)[item.key] ??
                  ''
                }
                onChange={(val) => handleMeasurementChange(item.key, val)}
                referenceValue={referenceData[item.key]}
              />
            ))}
          </div>
        </CollapsibleSection>

        {/* 体型特征 */}
        <CollapsibleSection
          title="体型特征"
          icon={<span className="text-lg">🧍</span>}
          isOpen={sections.bodyType}
          onToggle={() => toggleSection('bodyType')}
          count={5}
        >
          <div className="space-y-6">
            {/* 肩型 */}
            <div>
              <p className="text-sm font-medium text-gray-300 mb-3">肩型</p>
              <div className="flex flex-wrap gap-2">
                {shoulderTypes.map((type) => (
                  <BodyTypeTag
                    key={type.value}
                    label={type.label}
                    value={type.value}
                    selected={formData.shoulderType === type.value}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        shoulderType: type.value as MeasurementData['shoulderType'],
                      }))
                    }
                  />
                ))}
              </div>
            </div>

            {/* 胸型 */}
            <div>
              <p className="text-sm font-medium text-gray-300 mb-3">胸型</p>
              <div className="flex flex-wrap gap-2">
                {chestTypes.map((type) => (
                  <BodyTypeTag
                    key={type.value}
                    label={type.label}
                    value={type.value}
                    selected={formData.chestType === type.value}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        chestType: type.value as MeasurementData['chestType'],
                      }))
                    }
                  />
                ))}
              </div>
            </div>

            {/* 背型 */}
            <div>
              <p className="text-sm font-medium text-gray-300 mb-3">背型</p>
              <div className="flex flex-wrap gap-2">
                {backTypes.map((type) => (
                  <BodyTypeTag
                    key={type.value}
                    label={type.label}
                    value={type.value}
                    selected={formData.backType === type.value}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        backType: type.value as MeasurementData['backType'],
                      }))
                    }
                  />
                ))}
              </div>
            </div>

            {/* 腹型 */}
            <div>
              <p className="text-sm font-medium text-gray-300 mb-3">腹型</p>
              <div className="flex flex-wrap gap-2">
                {bellyTypes.map((type) => (
                  <BodyTypeTag
                    key={type.value}
                    label={type.label}
                    value={type.value}
                    selected={formData.bellyType === type.value}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        bellyType: type.value as MeasurementData['bellyType'],
                      }))
                    }
                  />
                ))}
              </div>
            </div>

            {/* 姿势 */}
            <div>
              <p className="text-sm font-medium text-gray-300 mb-3">姿势</p>
              <div className="flex flex-wrap gap-2">
                {postureTypes.map((type) => (
                  <BodyTypeTag
                    key={type.value}
                    label={type.label}
                    value={type.value}
                    selected={formData.postureType === type.value}
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        postureType: type.value as MeasurementData['postureType'],
                      }))
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* 特殊体型标签 */}
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-5 h-5 text-[#C9A96E]" />
            <span className="font-semibold text-white">特殊体型标签</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {specialTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm transition-colors border',
                  selectedTags.includes(tag)
                    ? 'bg-[#C9A96E]/10 text-[#C9A96E] border-[#C9A96E]/30'
                    : 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* 照片上传 */}
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
          <PhotoUpload
            photos={photos}
            onAdd={handleAddPhoto}
            onRemove={handleRemovePhoto}
          />
        </div>

        {/* 特殊备注 */}
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-gray-400" />
            <span className="font-semibold text-white">特殊备注</span>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="请输入特殊说明或注意事项..."
            rows={4}
            className="w-full px-4 py-3 bg-gray-950 border border-gray-700 rounded-lg text-white placeholder-gray-600 outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20 transition-colors resize-none"
          />
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="flex items-center justify-end gap-3 sticky bottom-0 bg-gray-950 pt-4 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
        >
          取消
        </button>
        <button
          onClick={() => handleSave(false)}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          保存草稿
        </button>
        <button
          onClick={() => handleSave(true)}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2 bg-[#C9A96E] text-[#1C1C1E] font-medium rounded-lg hover:bg-[#d4b87a] transition-colors disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          提交审核
        </button>
      </div>
    </div>
  );
}
