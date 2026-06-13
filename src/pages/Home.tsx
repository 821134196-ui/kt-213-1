import { Link } from 'react-router-dom';
import { Scissors, Ruler, Factory, Shirt } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF8F5] to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Shirt className="w-16 h-16 text-[#C9A96E]" />
          </div>
          <h1 className="text-5xl font-bold text-[#1C1C1E] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            臻裁定制
          </h1>
          <p className="text-xl text-[#6B6B6B] max-w-2xl mx-auto">
            高端服装定制全链路数字化管理平台
          </p>
          <p className="text-sm text-[#999] mt-2">
            从量体到交付，一站式智能定制解决方案
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Link
            to="/customer"
            className="group block p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#C9A96E] hover:-translate-y-1"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#1C1C1E] to-[#3a3a3c] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Scissors className="w-8 h-8 text-[#C9A96E]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1C1C1E] mb-3">客户下单端</h2>
            <p className="text-[#6B6B6B] mb-4">
              浏览款式、在线定制、查看订单进度、预约试穿
            </p>
            <div className="flex items-center text-[#C9A96E] font-medium">
              <span>立即体验</span>
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link
            to="/tailor"
            className="group block p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#C9A96E] hover:-translate-y-1"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#1C1C1E] to-[#3a3a3c] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Ruler className="w-8 h-8 text-[#C9A96E]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1C1C1E] mb-3">量体师端</h2>
            <p className="text-[#6B6B6B] mb-4">
              量体数据录入、版型生成、历史对比、版型管理
            </p>
            <div className="flex items-center text-[#C9A96E] font-medium">
              <span>进入工作台</span>
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link
            to="/factory"
            className="group block p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#C9A96E] hover:-translate-y-1"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#1C1C1E] to-[#3a3a3c] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Factory className="w-8 h-8 text-[#C9A96E]" />
            </div>
            <h2 className="text-2xl font-bold text-[#1C1C1E] mb-3">工厂工单端</h2>
            <p className="text-[#6B6B6B] mb-4">
              工单看板、生产流转、质检管理、面料库存、交付
            </p>
            <div className="flex items-center text-[#C9A96E] font-medium">
              <span>进入工厂</span>
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-lg font-semibold text-[#1C1C1E] mb-4">测试账号</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <span className="text-[#6B6B6B]">管理员：</span>
              <span className="font-mono text-[#1C1C1E]">admin / 123456</span>
            </div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <span className="text-[#6B6B6B]">客户：</span>
              <span className="font-mono text-[#1C1C1E]">customer1 / 123456</span>
            </div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <span className="text-[#6B6B6B]">量体师：</span>
              <span className="font-mono text-[#1C1C1E]">tailor1 / 123456</span>
            </div>
            <div className="px-4 py-2 bg-gray-100 rounded-lg">
              <span className="text-[#6B6B6B]">工厂：</span>
              <span className="font-mono text-[#1C1C1E]">factory1 / 123456</span>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center text-[#999] text-sm">
          <p>© 2024 臻裁定制 · 高端服装定制管理系统</p>
        </div>
      </div>
    </div>
  );
}
