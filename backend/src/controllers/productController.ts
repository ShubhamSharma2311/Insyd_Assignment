import { Request, Response } from 'express';
import Product from '../models/Product';
import Transaction from '../models/Transaction';

// Calculate health score for a product
const calculateHealthScore = (product: any): number => {
  const now = new Date();

  // Sales velocity (40% weight)
  // Calculate average daily sales based on totalSold and product age
  const productAge = Math.max(1, Math.ceil((now.getTime() - new Date(product.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
  const dailySales = product.totalSold / productAge;
  const velocityScore = Math.min(100, dailySales * 20); // Max out at 5 sales/day

  // Stock turnover (30% weight)
  const avgStock = Math.max(1, product.currentStock);
  const turnover = (product.totalSold / avgStock) * 10;
  const turnoverScore = Math.min(100, turnover);

  // Recency of last sale (30% weight)
  let recencyScore = 50; // Default for products never sold
  if (product.lastSaleDate) {
    const daysSinceLastSale = Math.ceil((now.getTime() - new Date(product.lastSaleDate).getTime()) / (1000 * 60 * 60 * 24));
    recencyScore = Math.max(0, 100 - (daysSinceLastSale * 2)); // Drops 2 points per day
  }

  // Weighted score
  const healthScore = Math.round(
    (velocityScore * 0.4) + (turnoverScore * 0.3) + (recencyScore * 0.3)
  );

  return Math.min(100, Math.max(0, healthScore));
};

// Get all products
export const getProducts = async (req: Request, res: Response) => {
  try {
    const { category, search, lowStock, deadStock } = req.query;

    let query: any = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } },
      ];
    }

    if (lowStock === 'true') {
      query.$expr = { $lte: ['$currentStock', '$minStockLevel'] };
    }

    if (deadStock === 'true') {
      query.healthScore = { $lt: 40 };
    }

    const products = await Product.find(query)
      .populate('category', 'name')
      .sort({ updatedAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error });
  }
};

// Get single product
export const getProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name');
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error });
  }
};

// Create product
export const createProduct = async (req: Request, res: Response) => {
  try {
    const {
      sku,
      name,
      description,
      category,
      currentStock,
      unit,
      costPrice,
      sellingPrice,
      minStockLevel,
      location,
    } = req.body;

    // Check if SKU already exists
    const existingProduct = await Product.findOne({ sku: sku.toUpperCase() });
    if (existingProduct) {
      return res.status(400).json({ message: 'SKU already exists' });
    }

    const product = new Product({
      sku,
      name,
      description,
      category,
      currentStock,
      unit,
      costPrice,
      sellingPrice,
      minStockLevel,
      location,
    });

    // Calculate initial health score
    product.healthScore = calculateHealthScore(product);

    await product.save();

    // If initial stock > 0, create a STOCK_IN transaction
    if (currentStock > 0) {
      await Transaction.create({
        product: product._id,
        type: 'STOCK_IN',
        quantity: currentStock,
        previousStock: 0,
        newStock: currentStock,
        notes: 'Initial stock',
      });
    }

    const populatedProduct = await Product.findById(product._id).populate('category', 'name');
    res.status(201).json(populatedProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error });
  }
};

// Update product
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const {
      name,
      description,
      category,
      unit,
      costPrice,
      sellingPrice,
      minStockLevel,
      location,
    } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        category,
        unit,
        costPrice,
        sellingPrice,
        minStockLevel,
        location,
      },
      { new: true, runValidators: true }
    ).populate('category', 'name');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product', error });
  }
};

// Delete product
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Delete all transactions for this product
    await Transaction.deleteMany({ product: req.params.id });

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error });
  }
};

// Update health scores for all products (can be called periodically)
export const updateHealthScores = async (req: Request, res: Response) => {
  try {
    const products = await Product.find();

    for (const product of products) {
      product.healthScore = calculateHealthScore(product);
      await product.save();
    }

    res.json({ message: `Updated health scores for ${products.length} products` });
  } catch (error) {
    res.status(500).json({ message: 'Error updating health scores', error });
  }
};
