'use client';

import { useEffect, useState } from 'react';
import {
  Plus,
  ArrowDownCircle,
  ArrowUpCircle,
  AlertCircle,
  RefreshCw,
  ArrowLeftRight,
} from 'lucide-react';
import TransactionBadge from '@/components/TransactionBadge';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';
import TransactionModal from '@/components/TransactionModal';
import { getTransactions, getProducts, Transaction, Product } from '@/lib/api';
import { formatDateTime, formatNumber } from '@/lib/utils';

export default function TransactionsPage() {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filterType, setFilterType] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<string>('STOCK_IN');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [transactionsRes, productsRes] = await Promise.all([
        getTransactions({ limit: 100, type: filterType || undefined }),
        getProducts(),
      ]);
      setTransactions(transactionsRes.data);
      setProducts(productsRes.data);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filterType]);

  const handleOpenModal = (type: string) => {
    setTransactionType(type);
    setModalOpen(true);
  };

  const handleModalSuccess = () => {
    setModalOpen(false);
    fetchData();
  };

  const quickActions = [
    {
      label: 'Stock In',
      type: 'STOCK_IN',
      icon: ArrowDownCircle,
      color: 'bg-green-600 hover:bg-green-700',
    },
    {
      label: 'Stock Out',
      type: 'STOCK_OUT',
      icon: ArrowUpCircle,
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      label: 'Damaged',
      type: 'DAMAGED',
      icon: AlertCircle,
      color: 'bg-red-600 hover:bg-red-700',
    },
    {
      label: 'Adjust',
      type: 'ADJUSTED',
      icon: RefreshCw,
      color: 'bg-purple-600 hover:bg-purple-700',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-500">Record and view stock movements</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((action) => (
          <button
            key={action.type}
            onClick={() => handleOpenModal(action.type)}
            className={`flex items-center justify-center gap-2 px-4 py-3 text-white rounded-xl ${action.color} transition-colors`}
          >
            <action.icon className="w-5 h-5" />
            <span className="font-medium">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">Filter by type:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilterType('')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filterType === ''
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterType('STOCK_IN')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filterType === 'STOCK_IN'
                  ? 'bg-green-600 text-white'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              Stock In
            </button>
            <button
              onClick={() => setFilterType('STOCK_OUT')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filterType === 'STOCK_OUT'
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              Stock Out
            </button>
            <button
              onClick={() => setFilterType('DAMAGED')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filterType === 'DAMAGED'
                  ? 'bg-red-600 text-white'
                  : 'bg-red-100 text-red-700 hover:bg-red-200'
              }`}
            >
              Damaged
            </button>
            <button
              onClick={() => setFilterType('ADJUSTED')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filterType === 'ADJUSTED'
                  ? 'bg-purple-600 text-white'
                  : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              }`}
            >
              Adjusted
            </button>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner />
          </div>
        ) : transactions.length === 0 ? (
          <EmptyState
            icon={ArrowLeftRight}
            title="No transactions found"
            description="Start recording stock movements to track your inventory."
            action={{
              label: 'Record Stock In',
              onClick: () => handleOpenModal('STOCK_IN'),
            }}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock Change
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {transactions.map((transaction) => {
                  const product =
                    typeof transaction.product === 'object' ? transaction.product : null;

                  return (
                    <tr key={transaction._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatDateTime(transaction.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <TransactionBadge type={transaction.type} />
                      </td>
                      <td className="px-6 py-4">
                        {product ? (
                          <div>
                            <p className="font-medium text-gray-900">{product.name}</p>
                            <p className="text-sm text-gray-500">{product.sku}</p>
                          </div>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`font-medium ${
                            transaction.type === 'STOCK_IN'
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {transaction.type === 'STOCK_IN' ? '+' : '-'}
                          {formatNumber(transaction.quantity)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatNumber(transaction.previousStock)} →{' '}
                        {formatNumber(transaction.newStock)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                        {transaction.notes || '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleModalSuccess}
        type={transactionType}
        products={products}
      />
    </div>
  );
}
