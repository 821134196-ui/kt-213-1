import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  ScrollText,
  Truck,
  User,
  ChevronDown,
  Filter,
  Menu,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  icon: typeof LayoutDashboard
  path: string
}

const navItems: NavItem[] = [
  { label: '工单看板', icon: LayoutDashboard, path: '/factory/kanban' },
  { label: '面料库', icon: ScrollText, path: '/factory/fabrics' },
  { label: '交付管理', icon: Truck, path: '/factory/delivery' },
]

const stationOptions = ['全部工序', '裁剪', '缝制', '整烫', '质检']

export default function FactoryLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedStation, setSelectedStation] = useState('全部工序')
  const [stationDropdownOpen, setStationDropdownOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-zinc-950 flex">
      <aside
        className={cn(
          'bg-zinc-900 dark:bg-zinc-900 text-white transition-all duration-300 flex flex-col',
          sidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        <div className="h-16 flex items-center px-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
              <span className="text-zinc-900 font-bold text-lg">定</span>
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="font-bold text-white">定制工坊</h1>
                <p className="text-xs text-zinc-400">工厂管理端</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto p-1 rounded hover:bg-zinc-800 lg:hidden"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => navigate(item.path)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                  isActive
                    ? 'bg-amber-500/20 text-amber-400'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800',
                  !sidebarOpen && 'justify-center'
                )
              }
            >
              <item.icon size={20} />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-zinc-800">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-9 h-9 rounded-full bg-zinc-700 flex items-center justify-center">
              <User size={18} className="text-zinc-400" />
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">张师傅</p>
                <p className="text-xs text-zinc-500">车间主管</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 flex items-center px-6 gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 lg:hidden"
          >
            <Menu size={20} className="text-gray-600 dark:text-gray-300" />
          </button>

          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
            <span className="text-sm text-gray-500 dark:text-gray-400">工序筛选：</span>
            <div className="relative">
              <button
                onClick={() => setStationDropdownOpen(!stationDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-zinc-800 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors"
              >
                {selectedStation}
                <ChevronDown size={14} />
              </button>
              {stationDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-32 bg-white dark:bg-zinc-800 rounded-md shadow-lg border border-gray-200 dark:border-zinc-700 py-1 z-50">
                  {stationOptions.map((station) => (
                    <button
                      key={station}
                      onClick={() => {
                        setSelectedStation(station)
                        setStationDropdownOpen(false)
                      }}
                      className={cn(
                        'w-full px-3 py-1.5 text-left text-sm hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors',
                        selectedStation === station
                          ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20'
                          : 'text-gray-700 dark:text-gray-300'
                      )}
                    >
                      {station}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                今日工单
              </p>
              <p className="text-lg font-bold text-amber-500">28</p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
