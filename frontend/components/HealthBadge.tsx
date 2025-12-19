import { getHealthColor, getHealthLabel, getHealthEmoji } from '@/lib/utils';

interface HealthBadgeProps {
  score: number;
  showScore?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function HealthBadge({ score, showScore = true, size = 'md' }: HealthBadgeProps) {
  const colorClass = getHealthColor(score);
  const label = getHealthLabel(score);
  const emoji = getHealthEmoji(score);

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span className={`inline-flex items-center gap-1 font-medium rounded-full ${colorClass} ${sizeClasses[size]}`}>
      <span>{emoji}</span>
      {showScore ? (
        <span>{score}</span>
      ) : (
        <span>{label}</span>
      )}
    </span>
  );
}
