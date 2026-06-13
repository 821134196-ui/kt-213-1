import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Ruler,
  GitCompare,
  Layers,
  Bell,
  User,
  Menu,
  X,
  Scissors,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    path: '/tailor',
    label: '任务概览',
    icon: LayoutDashboard,
    end: true,
  },
  {
    path: '/tailor/measurement',
    label: '量体录入',
    icon: Ruler,
  },
  {
    path: '/tailor/history',
    label: '历史对比',
    icon: GitCompare,
  },
  {
    path: '/tailor/patterns',
    label: '版型管理',
    icon: Layers,
  },
];

export default function TailorLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#1C1C1E] text-gray-100 flex">
      {/* 侧边栏 */}
      <aside
        className={cn(
          'bg-[#1C1C1E] border-r border-gray-800 flex flex-col transition-all duration-300',
          sidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#C9A96E] flex items-center justify-center">
              <Scissors className="w-6 h-6 text-[#1C1C1E]" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="text-lg font-bold text-white">量体师端</h1>
                <p className="text-xs text-gray-500">高级定制系统</p>
              </div>
            )}
          </div>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.end
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                  isActive
                    ? 'bg-[#C9A96E]/10 text-[#C9A96E]'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* 折叠按钮 */}
        <div className="p-3 border-t border-gray-800">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center py-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* 顶部状态栏 */}
        <header className="h-16 bg-[#1C1C1E] border-b border-gray-800 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-white">
              {navItems.find((item) =>
                item.end
                  ? location.pathname === item.path
                  : location.pathname.startsWith(item.path)
              )?.label || '量体师端'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* 通知 */}
            <button className="relative p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* 用户信息 */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-800">
              <div className="w-9 h-9 rounded-full bg-[#C9A96E]/20 flex items-center justify-center">
                <User className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-white">张师傅</p>
                <p className="text-xs text-gray-500">高级量体师</p>
              </div>
            </div>
          </div>
        </header>

        {/* 内容区域 */}
        <main className="flex-1 overflow-auto bg-gray-950 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
