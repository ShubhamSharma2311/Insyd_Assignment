import { Router } from 'express';
import {
  getTransactions,
  getProductTransactions,
  createTransaction,
  getTransactionStats,
} from '../controllers/transactionController';

const router = Router();

/**
 * @swagger
 * /api/transactions:
 *   get:
 *     summary: Get all transactions
 *     description: Retrieve a list of all inventory transactions
 *     tags: [Transactions]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [STOCK_IN, STOCK_OUT, DAMAGED, ADJUSTED]
 *         description: Filter by transaction type
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *         description: Limit number of results
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *         description: Page number for pagination
 *     responses:
 *       200:
 *         description: List of transactions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 *       500:
 *         description: Server error
 */
router.get('/', getTransactions);

/**
 * @swagger
 * /api/transactions/stats:
 *   get:
 *     summary: Get transaction statistics
 *     description: Retrieve statistical information about transactions
 *     tags: [Transactions]
 *     responses:
 *       200:
 *         description: Transaction statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalTransactions:
 *                   type: number
 *                   example: 150
 *                 byType:
 *                   type: object
 *                   properties:
 *                     STOCK_IN:
 *                       type: number
 *                       example: 60
 *                     STOCK_OUT:
 *                       type: number
 *                       example: 70
 *                     DAMAGED:
 *                       type: number
 *                       example: 10
 *                     ADJUSTED:
 *                       type: number
 *                       example: 10
 *       500:
 *         description: Server error
 */
router.get('/stats', getTransactionStats);

/**
 * @swagger
 * /api/transactions/product/{productId}:
 *   get:
 *     summary: Get product transactions
 *     description: Retrieve all transactions for a specific product
 *     tags: [Transactions]
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     responses:
 *       200:
 *         description: List of product transactions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.get('/product/:productId', getProductTransactions);

/**
 * @swagger
 * /api/transactions:
 *   post:
 *     summary: Create a new transaction
 *     description: Create a new inventory transaction (stock in/out, damaged, adjusted)
 *     tags: [Transactions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product
 *               - type
 *               - quantity
 *             properties:
 *               product:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439012
 *                 description: Product ID
 *               type:
 *                 type: string
 *                 enum: [STOCK_IN, STOCK_OUT, DAMAGED, ADJUSTED]
 *                 example: STOCK_IN
 *               quantity:
 *                 type: number
 *                 minimum: 1
 *                 example: 20
 *               notes:
 *                 type: string
 *                 example: New shipment received
 *     responses:
 *       201:
 *         description: Transaction created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 *       400:
 *         description: Invalid input or insufficient stock
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.post('/', createTransaction);

export default router;
