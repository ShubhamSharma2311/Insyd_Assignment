'use client';

import { useEffect, useState } from 'react';
import {
  Package,
  AlertTriangle,
  TrendingDown,
  IndianRupee,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import StatCard from '@/components/StatCard';
import HealthBadge from '@/components/HealthBadge';
import TransactionBadge from '@/components/TransactionBadge';
import LoadingSpinner from '@/components/LoadingSpinner';
import InventoryChart from '@/components/charts/InventoryChart';
import CategoryPieChart from '@/components/charts/CategoryPieChart';
import HealthDonutChart from '@/components/charts/HealthDonutChart';
import { getDashboardStats, getHealthScores, getInventoryTrends, DashboardStats, HealthScoreData } from '@/lib/api';
import { formatCurrency, formatDateTime, formatNumber } from '@/lib/utils';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [healthData, setHealthData] = useState<HealthScoreData | null>(null);
  const [trendData, setTrendData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, healthRes, trendRes] = await Promise.all([
          getDashboardStats(),
          getHealthScores(),
          getInventoryTrends(7),
        ]);
        setStats(statsRes.data);
        setHealthData(healthRes.data);
        setTrendData(trendRes.data);
      } catch (err) {
        setError('Failed to load dashboard data. Make sure the backend is running.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4" />
        <p className="text-gray-600 text-center max-w-md">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Overview of your inventory status</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Products"
          value={formatNumber(stats?.overview.totalProducts || 0)}
          icon={Package}
          color="blue"
        />
        <StatCard
          title="Low Stock Items"
          value={formatNumber(stats?.overview.lowStockProducts || 0)}
          icon={AlertTriangle}
          color="yellow"
        />
        <StatCard
          title="Dead Stock"
          value={formatNumber(stats?.overview.deadStockProducts || 0)}
          icon={TrendingDown}
          color="red"
        />
        <StatCard
          title="Inventory Value"
          value={formatCurrency(stats?.overview.totalValue || 0)}
          icon={IndianRupee}
          color="green"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stock Movement Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Stock Movement (Last 7 Days)</h2>
          </div>
          {trendData.length > 0 ? (
            <InventoryChart data={trendData} />
          ) : (
            <div className="h-80 flex items-center justify-center text-gray-400">
              No transaction data available
            </div>
          )}
        </div>

        {/* Health Score Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">SKU Health Distribution</h2>
          {healthData && (
            <>
              <HealthDonutChart data={healthData.breakdown} />
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-sm text-gray-600">Healthy</span>
                  </div>
                  <span className="text-sm font-medium">{healthData.breakdown.healthy}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="text-sm text-gray-600">Warning</span>
                  </div>
                  <span className="text-sm font-medium">{healthData.breakdown.warning}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-sm text-gray-600">Critical</span>
                  </div>
                  <span className="text-sm font-medium">{healthData.breakdown.critical}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Category Value Distribution</h2>
          {stats?.categoryBreakdown && stats.categoryBreakdown.length > 0 ? (
            <CategoryPieChart data={stats.categoryBreakdown} />
          ) : (
            <div className="h-80 flex items-center justify-center text-gray-400">
              No category data available
            </div>
          )}
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Low Stock Alerts</h2>
            <Link
              href="/products?lowStock=true"
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {healthData?.products
              .filter((p) => p.currentStock <= (p as any).minStockLevel)
              .slice(0, 5)
              .map((product) => (
                <div
                  key={product._id}
                  className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-yellow-600">{product.currentStock}</p>
                    <p className="text-xs text-gray-500">in stock</p>
                  </div>
                </div>
              ))}
            {(!healthData?.products || healthData.products.filter((p) => p.currentStock <= 10).length === 0) && (
              <p className="text-center text-gray-400 py-8">No low stock items</p>
            )}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
            <Link
              href="/transactions"
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {stats?.recentTransactions.slice(0, 5).map((transaction) => (
              <div
                key={transaction._id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <TransactionBadge type={transaction.type} size="sm" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {typeof transaction.product === 'object'
                        ? transaction.product.name
                        : 'Product'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDateTime(transaction.createdAt)}
                    </p>
                  </div>
                </div>
                <p className="font-medium text-gray-900">
                  {transaction.type === 'STOCK_IN' ? '+' : '-'}
                  {transaction.quantity}
                </p>
              </div>
            ))}
            {(!stats?.recentTransactions || stats.recentTransactions.length === 0) && (
              <p className="text-center text-gray-400 py-8">No recent transactions</p>
            )}
          </div>
        </div>
      </div>

      {/* Dead Stock Alert */}
      {healthData && healthData.breakdown.critical > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-red-100 rounded-lg">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800">Dead Stock Warning</h3>
              <p className="text-sm text-red-700 mt-1">
                You have {healthData.breakdown.critical} products with critical health scores.
                Consider running clearance sales or discontinuing these SKUs to free up capital.
              </p>
              <Link
                href="/products?deadStock=true"
                className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-red-700 hover:text-red-800"
              >
                View dead stock items <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
