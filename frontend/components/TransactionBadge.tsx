import { getTransactionTypeColor, getTransactionTypeLabel } from '@/lib/utils';

interface TransactionBadgeProps {
  type: string;
  size?: 'sm' | 'md';
}

export default function TransactionBadge({ type, size = 'md' }: TransactionBadgeProps) {
  const colorClass = getTransactionTypeColor(type);
  const label = getTransactionTypeLabel(type);

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
  };

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${colorClass} ${sizeClasses[size]}`}>
      {label}
    </span>
  );
}
