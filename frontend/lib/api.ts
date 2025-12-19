import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface Category {
  _id: string;
  name: string;
  description: string;
  productCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  _id: string;
  sku: string;
  name: string;
  description: string;
  category: Category | string;
  currentStock: number;
  unit: string;
  costPrice: number;
  sellingPrice: number;
  minStockLevel: number;
  location: string;
  lastSaleDate: string | null;
  totalSold: number;
  healthScore: number;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  _id: string;
  product: Product | string;
  type: 'STOCK_IN' | 'STOCK_OUT' | 'DAMAGED' | 'ADJUSTED';
  quantity: number;
  previousStock: number;
  newStock: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  overview: {
    totalProducts: number;
    lowStockProducts: number;
    deadStockProducts: number;
    totalValue: number;
    totalRetailValue: number;
  };
  categoryBreakdown: Array<{
    _id: string;
    name: string;
    count: number;
    totalStock: number;
    totalValue: number;
  }>;
  recentTransactions: Transaction[];
  stockTrend: Array<{
    _id: { date: string; type: string };
    totalQuantity: number;
  }>;
}

export interface HealthScoreData {
  products: Product[];
  breakdown: {
    healthy: number;
    warning: number;
    critical: number;
  };
}

// API Functions

// Categories
export const getCategories = () => api.get<Category[]>('/categories');
export const createCategory = (data: { name: string; description: string }) =>
  api.post<Category>('/categories', data);
export const updateCategory = (id: string, data: { name: string; description: string }) =>
  api.put<Category>(`/categories/${id}`, data);
export const deleteCategory = (id: string) => api.delete(`/categories/${id}`);

// Products
export const getProducts = (params?: {
  category?: string;
  search?: string;
  lowStock?: boolean;
  deadStock?: boolean;
}) => api.get<Product[]>('/products', { params });
export const getProduct = (id: string) => api.get<Product>(`/products/${id}`);
export const createProduct = (data: Partial<Product>) => api.post<Product>('/products', data);
export const updateProduct = (id: string, data: Partial<Product>) =>
  api.put<Product>(`/products/${id}`, data);
export const deleteProduct = (id: string) => api.delete(`/products/${id}`);

// Transactions
export const getTransactions = (params?: { limit?: number; type?: string; productId?: string }) =>
  api.get<Transaction[]>('/transactions', { params });
export const getProductTransactions = (productId: string) =>
  api.get<Transaction[]>(`/transactions/product/${productId}`);
export const createTransaction = (data: {
  productId: string;
  type: string;
  quantity: number;
  notes?: string;
}) => api.post<Transaction>('/transactions', data);

// Analytics
export const getDashboardStats = () => api.get<DashboardStats>('/analytics/dashboard');
export const getHealthScores = () => api.get<HealthScoreData>('/analytics/health-scores');
export const getCategoryStats = () => api.get('/analytics/category-stats');
export const getProductPerformance = () => api.get('/analytics/product-performance');
export const getInventoryTrends = (days?: number) =>
  api.get('/analytics/inventory-trends', { params: { days } });

export default api;
