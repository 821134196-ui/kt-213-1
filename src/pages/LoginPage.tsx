import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Scissors, Eye, EyeOff, Phone, Lock, User } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { SimpleTabs } from '@/components/ui/Tabs';
import { useAuthStore } from '@/stores/authStore';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, register } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const from =
    (location.state as { from?: { pathname: string } })?.from?.pathname ||
    '/customer';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(phone, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    if (password.length < 6) {
      setError('密码长度不能少于6位');
      return;
    }

    setIsLoading(true);

    try {
      await register(phone, password, name);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败');
    } finally {
      setIsLoading(false);
    }
  };

  const loginTab = (
    <form onSubmit={handleLogin} className="space-y-5">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="relative">
        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" />
        <Input
          type="tel"
          placeholder="请输入手机号"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="pl-10"
          required
        />
      </div>

      <div className="relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" />
        <Input
          type={showPassword ? 'text' : 'password'}
          placeholder="请输入密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="pl-10 pr-10"
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-600"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-charcoal-600">
          <input type="checkbox" className="rounded border-charcoal-300" />
          记住我
        </label>
        <a href="#" className="text-gold-600 hover:text-gold-500">
          忘记密码？
        </a>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isLoading}
      >
        登录
      </Button>
    </form>
  );

  const registerTab = (
    <form onSubmit={handleRegister} className="space-y-5">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="relative">
        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" />
        <Input
          type="text"
          placeholder="请输入姓名"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="pl-10"
          required
        />
      </div>

      <div className="relative">
        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" />
        <Input
          type="tel"
          placeholder="请输入手机号"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="pl-10"
          required
        />
      </div>

      <div className="relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" />
        <Input
          type={showPassword ? 'text' : 'password'}
          placeholder="请设置密码（至少6位）"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="pl-10 pr-10"
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-600"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      <div className="relative">
        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" />
        <Input
          type="password"
          placeholder="请确认密码"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="pl-10"
          required
        />
      </div>

      <div className="text-sm text-charcoal-500">
        <label className="flex items-start gap-2">
          <input
            type="checkbox"
            className="mt-1 rounded border-charcoal-300"
            required
          />
          <span>
            我已阅读并同意
            <a href="#" className="text-gold-600 hover:text-gold-500 mx-1">
              《用户协议》
            </a>
            和
            <a href="#" className="text-gold-600 hover:text-gold-500 mx-1">
              《隐私政策》
            </a>
          </span>
        </label>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isLoading}
      >
        注册
      </Button>
    </form>
  );

  const tabs = [
    { key: 'login', label: '登录', content: loginTab },
    { key: 'register', label: '注册', content: registerTab },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-ivory-200 to-ivory-300 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Link to="/customer" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-charcoal-800 rounded-xl flex items-center justify-center">
              <Scissors className="w-7 h-7 text-gold-500" />
            </div>
            <span className="text-2xl font-bold text-charcoal-800">定制工坊</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <SimpleTabs tabs={tabs} defaultActiveKey="login" />
        </div>

        <p className="text-center text-charcoal-400 text-sm mt-6">
          返回
          <Link
            to="/customer"
            className="text-gold-600 hover:text-gold-500 font-medium ml-1"
          >
            首页
          </Link>
        </p>
      </div>
    </div>
  );
}
