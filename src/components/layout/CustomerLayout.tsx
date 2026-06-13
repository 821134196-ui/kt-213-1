import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Scissors, User, ShoppingBag, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';

export default function CustomerLayout() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory-200">
      <header className="sticky top-0 z-50 bg-charcoal-800 border-b border-charcoal-700">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/customer" className="flex items-center gap-2">
              <Scissors className="w-8 h-8 text-gold-500" />
              <span className="text-xl font-bold text-gold-500 hidden sm:block">
                定制工坊
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link
                to="/customer"
                className="text-charcoal-300 hover:text-gold-500 transition-colors text-sm font-medium"
              >
                首页
              </Link>
              <Link
                to="/customer/orders"
                className="text-charcoal-300 hover:text-gold-500 transition-colors text-sm font-medium"
              >
                我的订单
              </Link>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-gold-500" />
                    </div>
                    <span className="text-sm text-charcoal-200">
                      {user?.name || user?.phone}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-sm text-charcoal-400 hover:text-gold-500 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    退出
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg bg-gold-500 text-charcoal-800 text-sm font-medium hover:bg-gold-400 transition-colors"
                >
                  登录
                </Link>
              )}
            </div>

            <button
              className="md:hidden p-2 text-charcoal-300 hover:text-gold-500"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-charcoal-700">
              <nav className="flex flex-col gap-3">
                <Link
                  to="/customer"
                  className="text-charcoal-300 hover:text-gold-500 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  首页
                </Link>
                <Link
                  to="/customer/orders"
                  className="text-charcoal-300 hover:text-gold-500 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  我的订单
                </Link>
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-2 py-2">
                      <User className="w-4 h-4 text-gold-500" />
                      <span className="text-sm text-charcoal-200">
                        {user?.name || user?.phone}
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="text-left text-charcoal-400 hover:text-gold-500 py-2"
                    >
                      退出登录
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="text-gold-500 font-medium py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    登录 / 注册
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-charcoal-800 border-t border-charcoal-700 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Scissors className="w-6 h-6 text-gold-500" />
              <span className="text-gold-500 font-bold">定制工坊</span>
            </div>
            <p className="text-charcoal-400 text-sm">
              © 2024 定制工坊. 保留所有权利.
            </p>
            <div className="flex items-center gap-6 text-sm text-charcoal-400">
              <a href="#" className="hover:text-gold-500 transition-colors">
                关于我们
              </a>
              <a href="#" className="hover:text-gold-500 transition-colors">
                联系客服
              </a>
              <a href="#" className="hover:text-gold-500 transition-colors">
                隐私政策
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
