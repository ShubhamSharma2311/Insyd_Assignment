import { Request, Response } from 'express';
import Transaction from '../models/Transaction';
import Product from '../models/Product';

// Calculate health score for a product
const calculateHealthScore = (product: any): number => {
  const now = new Date();

  const productAge = Math.max(1, Math.ceil((now.getTime() - new Date(product.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
  const dailySales = product.totalSold / productAge;
  const velocityScore = Math.min(100, dailySales * 20);

  const avgStock = Math.max(1, product.currentStock);
  const turnover = (product.totalSold / avgStock) * 10;
  const turnoverScore = Math.min(100, turnover);

  let recencyScore = 50;
  if (product.lastSaleDate) {
    const daysSinceLastSale = Math.ceil((now.getTime() - new Date(product.lastSaleDate).getTime()) / (1000 * 60 * 60 * 24));
    recencyScore = Math.max(0, 100 - (daysSinceLastSale * 2));
  }

  const healthScore = Math.round(
    (velocityScore * 0.4) + (turnoverScore * 0.3) + (recencyScore * 0.3)
  );

  return Math.min(100, Math.max(0, healthScore));
};

// Get all transactions
export const getTransactions = async (req: Request, res: Response) => {
  try {
    const { limit = 50, type, productId } = req.query;

    let query: any = {};

    if (type) {
      query.type = type;
    }

    if (productId) {
      query.product = productId;
    }

    const transactions = await Transaction.find(query)
      .populate('product', 'sku name')
      .sort({ createdAt: -1 })
      .limit(Number(limit));

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching transactions', error });
  }
};

// Get transactions for a specific product
export const getProductTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await Transaction.find({ product: req.params.productId })
      .populate('product', 'sku name')
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product transactions', error });
  }
};

// Create transaction (Stock In/Out/Damaged/Adjusted)
export const createTransaction = async (req: Request, res: Response) => {
  try {
    const { productId, type, quantity, notes } = req.body;

    // Find the product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const previousStock = product.currentStock;
    let newStock: number;

    // Calculate new stock based on transaction type
    switch (type) {
      case 'STOCK_IN':
        newStock = previousStock + quantity;
        break;
      case 'STOCK_OUT':
        if (previousStock < quantity) {
          return res.status(400).json({
            message: `Insufficient stock. Available: ${previousStock}, Requested: ${quantity}`
          });
        }
        newStock = previousStock - quantity;
        // Update last sale date and total sold
        product.lastSaleDate = new Date();
        product.totalSold += quantity;
        break;
      case 'DAMAGED':
        if (previousStock < quantity) {
          return res.status(400).json({
            message: `Insufficient stock. Available: ${previousStock}, Damaged: ${quantity}`
          });
        }
        newStock = previousStock - quantity;
        break;
      case 'ADJUSTED':
        // For adjustments, quantity can be positive (add) or we use newStock directly
        newStock = quantity; // In adjustment, quantity represents the new stock level
        break;
      default:
        return res.status(400).json({ message: 'Invalid transaction type' });
    }

    // Create the transaction
    const transaction = new Transaction({
      product: productId,
      type,
      quantity: type === 'ADJUSTED' ? Math.abs(newStock - previousStock) : quantity,
      previousStock,
      newStock,
      notes,
    });

    await transaction.save();

    // Update product stock
    product.currentStock = newStock;
    product.healthScore = calculateHealthScore(product);
    await product.save();

    const populatedTransaction = await Transaction.findById(transaction._id)
      .populate('product', 'sku name');

    res.status(201).json(populatedTransaction);
  } catch (error) {
    res.status(500).json({ message: 'Error creating transaction', error });
  }
};

// Get transaction statistics
export const getTransactionStats = async (req: Request, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // Today's transactions
    const todayStats = await Transaction.aggregate([
      { $match: { createdAt: { $gte: today } } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          totalQuantity: { $sum: '$quantity' },
        },
      },
    ]);

    // This month's transactions
    const monthStats = await Transaction.aggregate([
      { $match: { createdAt: { $gte: thisMonth } } },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          totalQuantity: { $sum: '$quantity' },
        },
      },
    ]);

    res.json({
      today: todayStats,
      thisMonth: monthStats,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching transaction stats', error });
  }
};
