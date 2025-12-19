'use client';

import { useEffect, useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
} from 'lucide-react';
import LoadingSpinner from '@/components/LoadingSpinner';
import HealthBadge from '@/components/HealthBadge';
import InventoryChart from '@/components/charts/InventoryChart';
import {
  getHealthScores,
  getCategoryStats,
  getProductPerformance,
  getInventoryTrends,
  HealthScoreData,
} from '@/lib/api';
import { formatCurrency, formatNumber, getDaysSince } from '@/lib/utils';

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [healthData, setHealthData] = useState<HealthScoreData | null>(null);
  const [categoryStats, setCategoryStats] = useState<any[]>([]);
  const [performance, setPerformance] = useState<any>(null);
  const [trends, setTrends] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [healthRes, categoryRes, performanceRes, trendsRes] = await Promise.all([
          getHealthScores(),
          getCategoryStats(),
          getProductPerformance(),
          getInventoryTrends(30),
        ]);
        setHealthData(healthRes.data);
        setCategoryStats(categoryRes.data);
        setPerformance(performanceRes.data);
        setTrends(trendsRes.data);
      } catch (err) {
        console.error('Failed to fetch analytics:', err);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500">Insights and performance metrics</p>
      </div>

      {/* Inventory Trends */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Stock Movement Trends (Last 30 Days)
          </h2>
        </div>
        {trends.length > 0 ? (
          <InventoryChart data={trends} />
        ) : (
          <div className="h-80 flex items-center justify-center text-gray-400">
            No trend data available
          </div>
        )}
      </div>

      {/* Performance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performers */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Top Performers</h2>
          </div>
          <div className="space-y-3">
            {performance?.topPerformers?.map((product: any, index: number) => (
              <div
                key={product._id}
                className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 flex items-center justify-center bg-green-600 text-white text-xs font-bold rounded-full">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{formatNumber(product.totalSold)} sold</p>
                  <HealthBadge score={product.healthScore} size="sm" />
                </div>
              </div>
            ))}
            {(!performance?.topPerformers || performance.topPerformers.length === 0) && (
              <p className="text-center text-gray-400 py-4">No data available</p>
            )}
          </div>
        </div>

        {/* Bottom Performers */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-red-600" />
            <h2 className="text-lg font-semibold text-gray-900">Needs Attention</h2>
          </div>
          <div className="space-y-3">
            {performance?.bottomPerformers?.map((product: any, index: number) => (
              <div
                key={product._id}
                className="flex items-center justify-between p-3 bg-red-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 flex items-center justify-center bg-red-600 text-white text-xs font-bold rounded-full">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">
                    {getDaysSince(product.lastSaleDate)
                      ? `${getDaysSince(product.lastSaleDate)} days ago`
                      : 'Never sold'}
                  </p>
                  <HealthBadge score={product.healthScore} size="sm" />
                </div>
              </div>
            ))}
            {(!performance?.bottomPerformers || performance.bottomPerformers.length === 0) && (
              <p className="text-center text-gray-400 py-4">No data available</p>
            )}
          </div>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <PieChart className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-gray-900">Category Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Products
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Total Stock
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Inventory Value
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Total Sold
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Avg Health
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categoryStats.map((cat) => (
                <tr key={cat.categoryId} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{cat.name}</td>
                  <td className="px-4 py-3 text-gray-600">{formatNumber(cat.productCount)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatNumber(cat.totalStock)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatCurrency(cat.totalValue)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatNumber(cat.totalSold)}</td>
                  <td className="px-4 py-3">
                    <HealthBadge score={cat.avgHealthScore} size="sm" />
                  </td>
                </tr>
              ))}
              {categoryStats.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                    No category data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Health Score Distribution */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">All Products by Health Score</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-green-50 rounded-lg text-center">
            <p className="text-3xl font-bold text-green-600">{healthData?.breakdown.healthy || 0}</p>
            <p className="text-sm text-green-700">Healthy Products</p>
            <p className="text-xs text-green-600 mt-1">Score 70+</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg text-center">
            <p className="text-3xl font-bold text-yellow-600">{healthData?.breakdown.warning || 0}</p>
            <p className="text-sm text-yellow-700">Warning Products</p>
            <p className="text-xs text-yellow-600 mt-1">Score 40-69</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg text-center">
            <p className="text-3xl font-bold text-red-600">{healthData?.breakdown.critical || 0}</p>
            <p className="text-sm text-red-700">Critical Products</p>
            <p className="text-xs text-red-600 mt-1">Score below 40</p>
          </div>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {healthData?.products.map((product) => (
            <div
              key={product._id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <HealthBadge score={product.healthScore} />
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-500">
                    {product.sku} • Stock: {formatNumber(product.currentStock)} • Sold: {formatNumber(product.totalSold)}
                  </p>
                </div>
              </div>
              <div className="text-right text-sm text-gray-500">
                {getDaysSince(product.lastSaleDate)
                  ? `Last sale: ${getDaysSince(product.lastSaleDate)} days ago`
                  : 'Never sold'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
