import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Layers,
  CheckCircle,
  XCircle,
  Clock,
  ChevronDown,
  User,
  Calendar,
  FileText,
  RefreshCw,
  AlertTriangle,
  Send,
} from 'lucide-react';
import PatternParamCard from '@/components/shared/PatternParamCard';
import GradingTable from '@/components/shared/GradingTable';
import { cn } from '@/lib/utils';

type PatternStatus = 'draft' | 'pending' | 'approved' | 'rejected';

interface VersionInfo {
  version: number;
  status: PatternStatus;
  createdAt: string;
  createdBy: string;
}

const statusConfig: Record<PatternStatus, { label: string; color: string; icon: React.ReactNode }> = {
  draft: {
    label: '草稿',
    color: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
    icon: <Clock className="w-4 h-4" />,
  },
  pending: {
    label: '待审核',
    color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    icon: <Clock className="w-4 h-4" />,
  },
  approved: {
    label: '已通过',
    color: 'bg-green-500/10 text-green-400 border-green-500/20',
    icon: <CheckCircle className="w-4 h-4" />,
  },
  rejected: {
    label: '已拒绝',
    color: 'bg-red-500/10 text-red-400 border-red-500/20',
    icon: <XCircle className="w-4 h-4" />,
  },
};

const mockVersions: VersionInfo[] = [
  {
    version: 3,
    status: 'pending',
    createdAt: '2024-01-15 16:20',
    createdBy: '张师傅',
  },
  {
    version: 2,
    status: 'rejected',
    createdAt: '2024-01-14 14:30',
    createdBy: '张师傅',
  },
  {
    version: 1,
    status: 'approved',
    createdAt: '2024-01-13 10:15',
    createdBy: '李师傅',
  },
];

const basePatternParams = [
  { name: '背宽', value: 18.5, unit: 'cm', description: '后背宽度测量值' },
  { name: '前宽', value: 17.8, unit: 'cm', description: '前胸宽度测量值' },
  { name: '袖窿宽', value: 12.5, unit: 'cm', description: '袖窿宽度' },
  { name: '领宽', value: 8.5, unit: 'cm', description: '领口宽度' },
  { name: '肩斜度', value: 20, unit: '°', description: '肩膀倾斜角度' },
  { name: '省道量', value: 2.5, unit: 'cm', description: '腰部省道大小' },
  { name: '侧缝余量', value: 1.5, unit: 'cm', description: '侧缝处预留缝份' },
  { name: '肩缝余量', value: 1, unit: 'cm', description: '肩缝处预留缝份' },
];

const postureCorrectionParams = [
  { name: '肩部调整', value: 0.5, unit: 'cm', description: '针对肩型的修正量' },
  { name: '胸部调整', value: -0.3, unit: 'cm', description: '针对胸型的修正量' },
  { name: '背部调整', value: 0.8, unit: 'cm', description: '针对背型的修正量' },
  { name: '腹部调整', value: 1.2, unit: 'cm', description: '针对腹型的修正量' },
];

const gradingDimensions = [
  {
    name: '胸围',
    key: 'chest',
    baseValue: 96,
    increments: { up: 4, down: 4, default: 4 },
  },
  {
    name: '腰围',
    key: 'waist',
    baseValue: 84,
    increments: { up: 3.5, down: 3.5, default: 3.5 },
  },
  {
    name: '臀围',
    key: 'hip',
    baseValue: 94,
    increments: { up: 3.8, down: 3.8, default: 3.8 },
  },
  {
    name: '肩宽',
    key: 'shoulder',
    baseValue: 44,
    increments: { up: 1.5, down: 1.5, default: 1.5 },
  },
  {
    name: '袖长',
    key: 'sleeve',
    baseValue: 58,
    increments: { up: 1, down: 1, default: 1 },
  },
  {
    name: '衣长',
    key: 'length',
    baseValue: 74,
    increments: { up: 1.5, down: 1.5, default: 1.5 },
  },
];

export default function PatternDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [selectedVersion, setSelectedVersion] = useState(3);
  const [showVersionDropdown, setShowVersionDropdown] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [status, setStatus] = useState<PatternStatus>('pending');
  const [processing, setProcessing] = useState(false);

  const currentVersion = mockVersions.find((v) => v.version === selectedVersion) || mockVersions[0];
  const statusInfo = statusConfig[status];

  const handleApprove = async () => {
    setProcessing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus('approved');
    } catch (error) {
      console.error('审核失败:', error);
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) return;
    setProcessing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus('rejected');
      setShowRejectModal(false);
      setRejectReason('');
    } catch (error) {
      console.error('拒绝失败:', error);
    } finally {
      setProcessing(false);
    }
  };

  const handleRegenerate = async () => {
    setProcessing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('重新生成版型');
    } catch (error) {
      console.error('生成失败:', error);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 顶部导航 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">版型参数详情</h1>
            <p className="text-sm text-gray-500">
              订单号: ORD20240115001 · 客户: 王先生 · 西装
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* 版本选择器 */}
          <div className="relative">
            <button
              onClick={() => setShowVersionDropdown(!showVersionDropdown)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white hover:bg-gray-800 transition-colors"
            >
              <Layers className="w-4 h-4 text-[#C9A96E]" />
              <span>版本 v{selectedVersion}.0</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {showVersionDropdown && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-gray-900 border border-gray-800 rounded-lg shadow-xl z-10 overflow-hidden">
                {mockVersions.map((version) => (
                  <button
                    key={version.version}
                    onClick={() => {
                      setSelectedVersion(version.version);
                      setStatus(version.status);
                      setShowVersionDropdown(false);
                    }}
                    className={cn(
                      'w-full flex items-center justify-between px-4 py-3 hover:bg-gray-800 transition-colors text-left',
                      selectedVersion === version.version && 'bg-[#C9A96E]/5'
                    )}
                  >
                    <div>
                      <p className="font-medium text-white">v{version.version}.0</p>
                      <p className="text-xs text-gray-500">
                        {version.createdBy} · {version.createdAt}
                      </p>
                    </div>
                    <div
                      className={cn(
                        'flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
                        statusConfig[version.status].color
                      )}
                    >
                      {statusConfig[version.status].icon}
                      {statusConfig[version.status].label}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 状态标签 */}
          <div
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border',
              statusInfo.color
            )}
          >
            {statusInfo.icon}
            {statusInfo.label}
          </div>
        </div>
      </div>

      {/* 基本信息卡片 */}
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center">
              <Layers className="w-7 h-7 text-[#C9A96E]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">
                西装版型 v{currentVersion.version}.0
              </h2>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {currentVersion.createdBy}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {currentVersion.createdAt}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 拒接原因显示 */}
        {status === 'rejected' && (
          <div className="mt-4 p-4 rounded-lg bg-red-500/5 border border-red-500/20">
            <div className="flex items-center gap-2 text-red-400 mb-2">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-medium">拒绝原因</span>
            </div>
            <p className="text-sm text-gray-400">
              肩部尺寸需要调整，当前肩宽偏小，建议增加 0.5cm。同时袖窿深度也需要加深 0.3cm 以保证穿着舒适度。
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧主内容 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 基础版型参数 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#C9A96E]" />
              <h3 className="text-lg font-semibold text-white">基础版型参数</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {basePatternParams.map((param) => (
                <PatternParamCard
                  key={param.name}
                  name={param.name}
                  value={param.value}
                  unit={param.unit}
                  description={param.description}
                />
              ))}
            </div>
          </div>

          {/* 体型修正参数 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-[#C9A96E]" />
              <h3 className="text-lg font-semibold text-white">体型修正参数</h3>
            </div>
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {postureCorrectionParams.map((param) => (
                  <div key={param.name} className="text-center">
                    <p className="text-sm text-gray-400 mb-2">{param.name}</p>
                    <p
                      className={cn(
                        'text-2xl font-bold',
                        param.value > 0
                          ? 'text-green-500'
                          : param.value < 0
                          ? 'text-red-500'
                          : 'text-gray-400'
                      )}
                    >
                      {param.value > 0 ? '+' : ''}
                      {param.value}
                      <span className="text-sm font-normal text-gray-500 ml-1">
                        cm
                      </span>
                    </p>
                    <p className="text-xs text-gray-600 mt-1">{param.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-800">
                <p className="text-sm text-gray-400">
                  <span className="text-[#C9A96E] font-medium">修正说明：</span>
                  根据客户体型特征（溜肩、凸肚）进行针对性版型调整，确保成衣贴合度和舒适度。
                </p>
              </div>
            </div>
          </div>

          {/* 放码尺寸表 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#C9A96E]" />
              <h3 className="text-lg font-semibold text-white">放码尺寸表</h3>
            </div>
            <GradingTable dimensions={gradingDimensions} />
          </div>
        </div>

        {/* 右侧侧边栏 */}
        <div className="space-y-6">
          {/* 操作面板 */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            <h3 className="font-semibold text-white mb-4">审核操作</h3>
            <div className="space-y-3">
              {status === 'pending' && (
                <>
                  <button
                    onClick={handleApprove}
                    disabled={processing}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                  >
                    <CheckCircle className="w-5 h-5" />
                    审核通过
                  </button>
                  <button
                    onClick={() => setShowRejectModal(true)}
                    disabled={processing}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                  >
                    <XCircle className="w-5 h-5" />
                    拒绝
                  </button>
                  <button
                    onClick={handleRegenerate}
                    disabled={processing}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-700 text-gray-300 font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className="w-5 h-5" />
                    重新生成
                  </button>
                </>
              )}

              {status === 'approved' && (
                <div className="text-center py-4">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <p className="text-green-400 font-medium">版型已通过审核</p>
                  <p className="text-sm text-gray-500 mt-1">已推送至工厂生产</p>
                </div>
              )}

              {status === 'rejected' && (
                <button
                  onClick={handleRegenerate}
                  disabled={processing}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#C9A96E] hover:bg-[#d4b87a] text-[#1C1C1E] font-medium rounded-lg transition-colors disabled:opacity-50"
                >
                  <RefreshCw className="w-5 h-5" />
                  重新生成版型
                </button>
              )}

              {status === 'draft' && (
                <button
                  onClick={() => setStatus('pending')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#C9A96E] hover:bg-[#d4b87a] text-[#1C1C1E] font-medium rounded-lg transition-colors"
                >
                  <Send className="w-5 h-5" />
                  提交审核
                </button>
              )}
            </div>
          </div>

          {/* 版型信息摘要 */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            <h3 className="font-semibold text-white mb-4">版型信息</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">款式类型</span>
                <span className="text-sm text-white">西装</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">版本号</span>
                <span className="text-sm text-white">v{currentVersion.version}.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">版型师</span>
                <span className="text-sm text-white">{currentVersion.createdBy}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">创建时间</span>
                <span className="text-sm text-white">{currentVersion.createdAt}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">尺码范围</span>
                <span className="text-sm text-white">S - XXL</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">参数数量</span>
                <span className="text-sm text-white">{basePatternParams.length + postureCorrectionParams.length} 项</span>
              </div>
            </div>
          </div>

          {/* 版本历史 */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            <h3 className="font-semibold text-white mb-4">版本历史</h3>
            <div className="space-y-3">
              {mockVersions.map((version, index) => (
                <div
                  key={version.version}
                  className={cn(
                    'relative pl-6 pb-3',
                    index < mockVersions.length - 1 && 'border-l-2 border-gray-800 ml-2'
                  )}
                >
                  <div
                    className={cn(
                      'absolute left-0 top-0 w-4 h-4 rounded-full border-2',
                      selectedVersion === version.version
                        ? 'bg-[#C9A96E] border-[#C9A96E]'
                        : 'bg-gray-900 border-gray-600'
                    )}
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">
                      v{version.version}.0
                    </span>
                    <span
                      className={cn(
                        'text-xs px-2 py-0.5 rounded-full',
                        statusConfig[version.status].color
                      )}
                    >
                      {statusConfig[version.status].label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {version.createdBy} · {version.createdAt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 拒绝原因弹窗 */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white">拒绝版型</h3>
                <p className="text-sm text-gray-500">请填写拒绝原因</p>
              </div>
            </div>

            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="请详细说明拒绝原因，以便版型师调整..."
              rows={4}
              className="w-full px-4 py-3 bg-gray-950 border border-gray-700 rounded-lg text-white placeholder-gray-600 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-colors resize-none"
            />

            <div className="flex items-center justify-end gap-3 mt-4">
              <button
                onClick={() => setShowRejectModal(false)}
                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim() || processing}
                className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
              >
                确认拒绝
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
