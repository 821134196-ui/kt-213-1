import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Check,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const timeSlots = [
  { id: '1', time: '09:00 - 10:00', available: true },
  { id: '2', time: '10:00 - 11:00', available: true },
  { id: '3', time: '11:00 - 12:00', available: false },
  { id: '4', time: '13:00 - 14:00', available: true },
  { id: '5', time: '14:00 - 15:00', available: true },
  { id: '6', time: '15:00 - 16:00', available: true },
  { id: '7', time: '16:00 - 17:00', available: false },
  { id: '8', time: '17:00 - 18:00', available: true },
];

const stores = [
  {
    id: '1',
    name: '国贸旗舰店',
    address: '北京市朝阳区建国门外大街1号国贸商城L2层',
    phone: '010-88888888',
  },
  {
    id: '2',
    name: '三里屯店',
    address: '北京市朝阳区三里屯太古里北区N2-31',
    phone: '010-66666666',
  },
];

export default function FittingBooking() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedStore, setSelectedStore] = useState<string>('1');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: (number | null)[] = [];
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月',
  ];
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const prevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const isDateSelectable = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    return date >= today;
  };

  const isDateSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === currentMonth.getMonth() &&
      selectedDate.getFullYear() === currentMonth.getFullYear()
    );
  };

  const handleDateClick = (day: number) => {
    if (!isDateSelectable(day)) return;
    setSelectedDate(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    );
    setSelectedTime(null);
  };

  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    navigate(`/customer/orders/${orderId}`);
  };

  const canSubmit = selectedDate && selectedTime;

  return (
    <div className="min-h-screen bg-ivory-200 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-charcoal-600 hover:text-charcoal-800 mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          返回订单详情
        </button>

        <h1 className="text-2xl font-bold text-charcoal-800 mb-6">预约试穿</h1>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gold-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal-800">半成品状态</h3>
                <p className="text-sm text-charcoal-500">
                  当前缝制进度 75%，预计 3 天后可试穿
                </p>
              </div>
            </div>
            <div className="h-2 bg-charcoal-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-gold-400 to-gold-500 rounded-full"
                style={{ width: '75%' }}
              />
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-gold-500" />
              选择日期
            </h2>

            <div className="flex items-center justify-between mb-4">
              <button
                onClick={prevMonth}
                className="p-2 rounded-lg hover:bg-charcoal-50 text-charcoal-600"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="font-medium text-charcoal-800">
                {currentMonth.getFullYear()}年 {monthNames[currentMonth.getMonth()]}
              </h3>
              <button
                onClick={nextMonth}
                className="p-2 rounded-lg hover:bg-charcoal-50 text-charcoal-600"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm text-charcoal-400 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className="aspect-square" />;
                }

                const selectable = isDateSelectable(day);
                const selected = isDateSelected(day);

                return (
                  <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    disabled={!selectable}
                    className={cn(
                      'aspect-square rounded-lg flex items-center justify-center text-sm transition-all',
                      selected
                        ? 'bg-gold-500 text-white font-medium'
                        : selectable
                        ? 'text-charcoal-700 hover:bg-gold-100 hover:text-gold-700'
                        : 'text-charcoal-200 cursor-not-allowed'
                    )}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-gold-500" />
              选择时间段
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {timeSlots.map((slot) => {
                const isSelected = selectedTime === slot.id;
                return (
                  <button
                    key={slot.id}
                    onClick={() => slot.available && setSelectedTime(slot.id)}
                    disabled={!slot.available}
                    className={cn(
                      'py-3 px-4 rounded-lg text-sm font-medium transition-all',
                      isSelected
                        ? 'bg-gold-500 text-white'
                        : slot.available
                        ? 'bg-ivory-100 text-charcoal-700 hover:bg-gold-100 hover:text-gold-700'
                        : 'bg-charcoal-50 text-charcoal-300 cursor-not-allowed'
                    )}
                  >
                    {slot.time}
                    {!slot.available && (
                      <span className="block text-xs mt-0.5">已约满</span>
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold-500" />
              选择门店
            </h2>

            <div className="space-y-3">
              {stores.map((store) => {
                const isSelected = selectedStore === store.id;
                return (
                  <div
                    key={store.id}
                    onClick={() => setSelectedStore(store.id)}
                    className={cn(
                      'p-4 rounded-lg border-2 cursor-pointer transition-all',
                      isSelected
                        ? 'border-gold-500 bg-gold-50'
                        : 'border-charcoal-200 hover:border-gold-300'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-charcoal-800">
                          {store.name}
                        </h4>
                        <p className="text-sm text-charcoal-500 mt-1">
                          {store.address}
                        </p>
                        <p className="text-sm text-charcoal-500 mt-1">
                          电话：{store.phone}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-gold-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
              修改意见（选填）
            </h2>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="请描述您希望调整的部位或修改意见，我们将提前准备..."
              className="w-full h-32 px-4 py-3 rounded-lg border border-charcoal-200 text-charcoal-800 placeholder-charcoal-300 resize-none focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400 transition-all"
            />
          </Card>

          {selectedDate && selectedTime && (
            <Card className="p-6 bg-gold-50 border-gold-200">
              <h3 className="font-medium text-charcoal-800 mb-3">预约确认</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-charcoal-500">日期：</span>
                  <span className="text-charcoal-800">
                    {selectedDate.getFullYear()}年{selectedDate.getMonth() + 1}月
                    {selectedDate.getDate()}日
                  </span>
                </p>
                <p>
                  <span className="text-charcoal-500">时间：</span>
                  <span className="text-charcoal-800">
                    {timeSlots.find((s) => s.id === selectedTime)?.time}
                  </span>
                </p>
                <p>
                  <span className="text-charcoal-500">门店：</span>
                  <span className="text-charcoal-800">
                    {stores.find((s) => s.id === selectedStore)?.name}
                  </span>
                </p>
              </div>
            </Card>
          )}

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleSubmit}
            isLoading={isSubmitting}
            disabled={!canSubmit}
          >
            确认预约
          </Button>
        </div>
      </div>
    </div>
  );
}
