import { Router } from 'express';
import {
  getDashboardStats,
  getHealthScores,
  getCategoryStats,
  getProductPerformance,
  getInventoryTrends,
} from '../controllers/analyticsController';

const router = Router();

/**
 * @swagger
 * /api/analytics/dashboard:
 *   get:
 *     summary: Get dashboard statistics
 *     description: Retrieve overall dashboard statistics including total products, categories, low stock items, and total value
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Dashboard statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalProducts:
 *                   type: number
 *                   example: 150
 *                 totalCategories:
 *                   type: number
 *                   example: 12
 *                 lowStockItems:
 *                   type: number
 *                   example: 8
 *                 totalInventoryValue:
 *                   type: number
 *                   example: 125000.50
 *                 recentTransactions:
 *                   type: number
 *                   example: 45
 *       500:
 *         description: Server error
 */
router.get('/dashboard', getDashboardStats);

/**
 * @swagger
 * /api/analytics/health-scores:
 *   get:
 *     summary: Get product health scores
 *     description: Retrieve health score distribution and products by health category
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Health score analytics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 healthy:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *                 warning:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *                 critical:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *                 averageHealthScore:
 *                   type: number
 *                   example: 68.5
 *       500:
 *         description: Server error
 */
router.get('/health-scores', getHealthScores);

/**
 * @swagger
 * /api/analytics/category-stats:
 *   get:
 *     summary: Get category statistics
 *     description: Retrieve statistics for each product category including product count and total value
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Category statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: Electronics
 *                   productCount:
 *                     type: number
 *                     example: 45
 *                   totalValue:
 *                     type: number
 *                     example: 45000.00
 *                   averageHealthScore:
 *                     type: number
 *                     example: 72.5
 *       500:
 *         description: Server error
 */
router.get('/category-stats', getCategoryStats);

/**
 * @swagger
 * /api/analytics/product-performance:
 *   get:
 *     summary: Get product performance metrics
 *     description: Retrieve performance metrics for products including best sellers and slow movers
 *     tags: [Analytics]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *           default: 10
 *         description: Number of products to return
 *     responses:
 *       200:
 *         description: Product performance data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 bestSellers:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *                 slowMovers:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *       500:
 *         description: Server error
 */
router.get('/product-performance', getProductPerformance);

/**
 * @swagger
 * /api/analytics/inventory-trends:
 *   get:
 *     summary: Get inventory trends
 *     description: Retrieve inventory trends and movement data over time
 *     tags: [Analytics]
 *     parameters:
 *       - in: query
 *         name: days
 *         schema:
 *           type: number
 *           default: 30
 *         description: Number of days to analyze
 *     responses:
 *       200:
 *         description: Inventory trend data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 trends:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       date:
 *                         type: string
 *                         format: date
 *                       stockIn:
 *                         type: number
 *                       stockOut:
 *                         type: number
 *                       damaged:
 *                         type: number
 *       500:
 *         description: Server error
 */
router.get('/inventory-trends', getInventoryTrends);

export default router;
