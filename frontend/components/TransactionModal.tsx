'use client';

import { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { createTransaction, Product } from '@/lib/api';
import { getTransactionTypeLabel, formatNumber } from '@/lib/utils';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  type: string;
  products: Product[];
}

export default function TransactionModal({
  isOpen,
  onClose,
  onSuccess,
  type,
  products,
}: TransactionModalProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedProduct(null);
      setQuantity(1);
      setNotes('');
      setSearchTerm('');
      setError('');
    }
  }, [isOpen, type]);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) {
      setError('Please select a product');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await createTransaction({
        productId: selectedProduct._id,
        type,
        quantity,
        notes,
      });
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case 'STOCK_IN':
        return 'bg-green-600';
      case 'STOCK_OUT':
        return 'bg-blue-600';
      case 'DAMAGED':
        return 'bg-red-600';
      case 'ADJUSTED':
        return 'bg-purple-600';
      default:
        return 'bg-gray-600';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/50 transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative bg-white rounded-xl shadow-xl max-w-lg w-full">
          {/* Header */}
          <div className={`flex items-center justify-between px-6 py-4 ${getTypeColor()} rounded-t-xl`}>
            <h2 className="text-lg font-semibold text-white">
              Record {getTransactionTypeLabel(type)}
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">
                {error}
              </div>
            )}

            {/* Product Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Product *
              </label>

              {selectedProduct ? (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className="font-medium text-gray-900">{selectedProduct.name}</p>
                    <p className="text-sm text-gray-500">
                      {selectedProduct.sku} • Current Stock: {formatNumber(selectedProduct.currentStock)} {selectedProduct.unit}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name or SKU..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg divide-y divide-gray-100">
                    {filteredProducts.length === 0 ? (
                      <p className="p-3 text-sm text-gray-500 text-center">No products found</p>
                    ) : (
                      filteredProducts.slice(0, 10).map((product) => (
                        <button
                          key={product._id}
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="w-full p-3 text-left hover:bg-gray-50 transition-colors"
                        >
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-sm text-gray-500">
                            {product.sku} • Stock: {formatNumber(product.currentStock)} {product.unit}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {type === 'ADJUSTED' ? 'New Stock Level' : 'Quantity'} *
              </label>
              <input
                type="number"
                required
                min={type === 'ADJUSTED' ? 0 : 1}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              {selectedProduct && type !== 'ADJUSTED' && (
                <p className="mt-1 text-sm text-gray-500">
                  {type === 'STOCK_IN'
                    ? `New stock will be: ${formatNumber(selectedProduct.currentStock + quantity)}`
                    : `New stock will be: ${formatNumber(Math.max(0, selectedProduct.currentStock - quantity))}`}
                </p>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes {type === 'DAMAGED' && '*'}
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                required={type === 'DAMAGED'}
                placeholder={
                  type === 'DAMAGED'
                    ? 'Describe the damage...'
                    : 'Optional notes...'
                }
                rows={2}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !selectedProduct}
                className={`px-4 py-2 text-white rounded-lg transition-colors disabled:opacity-50 ${getTypeColor()}`}
              >
                {loading ? 'Recording...' : `Record ${getTransactionTypeLabel(type)}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
