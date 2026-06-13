export function formatPrice(price: number, currency: string = '¥'): string {
  return `${currency}${price.toFixed(2)}`;
}

export function formatDate(dateStr: string, format: string = 'YYYY-MM-DD'): string {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes);
}

export function generateOrderNo(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${year}${month}${day}${random}`;
}

export function cmToInch(cm: number): number {
  return cm / 2.54;
}

export function inchToCm(inch: number): number {
  return inch * 2.54;
}

export function getStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    pending: '待处理',
    cutting: '裁剪中',
    sewing: '缝制中',
    fitting_pending: '待试穿',
    fitting_in_progress: '试穿中',
    ironing: '整烫中',
    qc: '质检中',
    completed: '已完成',
    shipped: '已发货',
    delivered: '已送达',
    aftersale: '售后中',
    closed: '已关闭',
    unpaid: '待支付',
    paid: '已支付',
    in_production: '生产中',
  };
  return statusMap[status] || status;
}

export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    cutting: 'bg-blue-100 text-blue-800',
    sewing: 'bg-blue-100 text-blue-800',
    fitting_pending: 'bg-purple-100 text-purple-800',
    fitting_in_progress: 'bg-purple-100 text-purple-800',
    ironing: 'bg-cyan-100 text-cyan-800',
    qc: 'bg-orange-100 text-orange-800',
    completed: 'bg-green-100 text-green-800',
    shipped: 'bg-indigo-100 text-indigo-800',
    delivered: 'bg-green-100 text-green-800',
    aftersale: 'bg-red-100 text-red-800',
    closed: 'bg-gray-100 text-gray-800',
    unpaid: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-green-100 text-green-800',
    in_production: 'bg-blue-100 text-blue-800',
  };
  return colorMap[status] || 'bg-gray-100 text-gray-800';
}
