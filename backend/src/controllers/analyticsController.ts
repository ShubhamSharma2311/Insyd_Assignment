import { Request, Response } from 'express';
import Product from '../models/Product';
import Transaction from '../models/Transaction';
import Category from '../models/Category';

// Get dashboard statistics
export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Total products
    const totalProducts = await Product.countDocuments();

    // Low stock products (current stock <= min stock level)
    const lowStockProducts = await Product.countDocuments({
      $expr: { $lte: ['$currentStock', '$minStockLevel'] }
    });

    // Dead stock products (health score < 40)
    const deadStockProducts = await Product.countDocuments({
      healthScore: { $lt: 40 }
    });

    // Total inventory value (cost price * current stock)
    const inventoryValue = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalValue: { $sum: { $multiply: ['$costPrice', '$currentStock'] } },
          totalRetailValue: { $sum: { $multiply: ['$sellingPrice', '$currentStock'] } },
        },
      },
    ]);

    // Category breakdown
    const categoryBreakdown = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalStock: { $sum: '$currentStock' },
          totalValue: { $sum: { $multiply: ['$costPrice', '$currentStock'] } },
        },
      },
      {
        $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: '_id',
          as: 'categoryInfo',
        },
      },
      {
        $unwind: '$categoryInfo',
      },
      {
        $project: {
          name: '$categoryInfo.name',
          count: 1,
          totalStock: 1,
          totalValue: 1,
        },
      },
    ]);

    // Recent transactions (last 10)
    const recentTransactions = await Transaction.find()
      .populate('product', 'sku name')
      .sort({ createdAt: -1 })
      .limit(10);

    // Stock movement trend (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const stockTrend = await Transaction.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            type: '$type',
          },
          totalQuantity: { $sum: '$quantity' },
        },
      },
      { $sort: { '_id.date': 1 } },
    ]);

    res.json({
      overview: {
        totalProducts,
        lowStockProducts,
        deadStockProducts,
        totalValue: inventoryValue[0]?.totalValue || 0,
        totalRetailValue: inventoryValue[0]?.totalRetailValue || 0,
      },
      categoryBreakdown,
      recentTransactions,
      stockTrend,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard stats', error });
  }
};

// Get health scores for all products
export const getHealthScores = async (req: Request, res: Response) => {
  try {
    const products = await Product.find()
      .populate('category', 'name')
      .select('sku name healthScore currentStock lastSaleDate totalSold category')
      .sort({ healthScore: 1 }); // Worst performing first

    const healthBreakdown = {
      healthy: products.filter(p => p.healthScore >= 70).length,
      warning: products.filter(p => p.healthScore >= 40 && p.healthScore < 70).length,
      critical: products.filter(p => p.healthScore < 40).length,
    };

    res.json({
      products,
      breakdown: healthBreakdown,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching health scores', error });
  }
};

// Get category-wise statistics
export const getCategoryStats = async (req: Request, res: Response) => {
  try {
    const categoryStats = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          productCount: { $sum: 1 },
          totalStock: { $sum: '$currentStock' },
          totalValue: { $sum: { $multiply: ['$costPrice', '$currentStock'] } },
          avgHealthScore: { $avg: '$healthScore' },
          totalSold: { $sum: '$totalSold' },
        },
      },
      {
        $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: '_id',
          as: 'categoryInfo',
        },
      },
      {
        $unwind: '$categoryInfo',
      },
      {
        $project: {
          categoryId: '$_id',
          name: '$categoryInfo.name',
          productCount: 1,
          totalStock: 1,
          totalValue: 1,
          avgHealthScore: { $round: ['$avgHealthScore', 0] },
          totalSold: 1,
        },
      },
      { $sort: { totalValue: -1 } },
    ]);

    res.json(categoryStats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching category stats', error });
  }
};

// Get top and bottom performing products
export const getProductPerformance = async (req: Request, res: Response) => {
  try {
    const topPerformers = await Product.find()
      .populate('category', 'name')
      .sort({ totalSold: -1, healthScore: -1 })
      .limit(5);

    const bottomPerformers = await Product.find()
      .populate('category', 'name')
      .sort({ healthScore: 1 })
      .limit(5);

    const lowStockItems = await Product.find({
      $expr: { $lte: ['$currentStock', '$minStockLevel'] }
    })
      .populate('category', 'name')
      .sort({ currentStock: 1 })
      .limit(10);

    res.json({
      topPerformers,
      bottomPerformers,
      lowStockItems,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product performance', error });
  }
};

// Get inventory trends over time
export const getInventoryTrends = async (req: Request, res: Response) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - Number(days));

    const trends = await Transaction.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            type: '$type',
          },
          count: { $sum: 1 },
          quantity: { $sum: '$quantity' },
        },
      },
      { $sort: { '_id.date': 1 } },
    ]);

    // Transform for chart consumption
    const dateMap: { [key: string]: any } = {};

    trends.forEach((t: any) => {
      if (!dateMap[t._id.date]) {
        dateMap[t._id.date] = {
          date: t._id.date,
          STOCK_IN: 0,
          STOCK_OUT: 0,
          DAMAGED: 0,
          ADJUSTED: 0,
        };
      }
      dateMap[t._id.date][t._id.type] = t.quantity;
    });

    res.json(Object.values(dateMap));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching inventory trends', error });
  }
};
