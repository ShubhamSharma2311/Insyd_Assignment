// Utility functions

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num);
};

export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
};

export const formatDateTime = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const getHealthColor = (score: number): string => {
  if (score >= 70) return 'text-green-600 bg-green-100';
  if (score >= 40) return 'text-yellow-600 bg-yellow-100';
  return 'text-red-600 bg-red-100';
};

export const getHealthLabel = (score: number): string => {
  if (score >= 70) return 'Healthy';
  if (score >= 40) return 'Warning';
  return 'Critical';
};

export const getHealthEmoji = (score: number): string => {
  if (score >= 70) return '🟢';
  if (score >= 40) return '🟡';
  return '🔴';
};

export const getTransactionTypeColor = (type: string): string => {
  switch (type) {
    case 'STOCK_IN':
      return 'text-green-600 bg-green-100';
    case 'STOCK_OUT':
      return 'text-blue-600 bg-blue-100';
    case 'DAMAGED':
      return 'text-red-600 bg-red-100';
    case 'ADJUSTED':
      return 'text-purple-600 bg-purple-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

export const getTransactionTypeLabel = (type: string): string => {
  switch (type) {
    case 'STOCK_IN':
      return 'Stock In';
    case 'STOCK_OUT':
      return 'Stock Out';
    case 'DAMAGED':
      return 'Damaged';
    case 'ADJUSTED':
      return 'Adjusted';
    default:
      return type;
  }
};

export const getDaysSince = (date: string | Date | null): number | null => {
  if (!date) return null;
  const now = new Date();
  const past = new Date(date);
  const diffTime = Math.abs(now.getTime() - past.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const classNames = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};
