'use client';

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface HealthBreakdown {
  healthy: number;
  warning: number;
  critical: number;
}

interface HealthDonutChartProps {
  data: HealthBreakdown;
}

export default function HealthDonutChart({ data }: HealthDonutChartProps) {
  const chartData = [
    { name: 'Healthy', value: data.healthy, color: '#22c55e' },
    { name: 'Warning', value: data.warning, color: '#f59e0b' },
    { name: 'Critical', value: data.critical, color: '#ef4444' },
  ].filter((item) => item.value > 0);

  const total = data.healthy + data.warning + data.critical;

  return (
    <div className="relative h-48">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={70}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900">{total}</p>
          <p className="text-xs text-gray-500">Products</p>
        </div>
      </div>
    </div>
  );
}
