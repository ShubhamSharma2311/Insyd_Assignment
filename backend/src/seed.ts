import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category';
import Product from './models/Product';
import Transaction from './models/Transaction';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/inventory_db';

const categories = [
  { name: 'Tiles', description: 'Floor and wall tiles including ceramic, vitrified, and marble' },
  { name: 'Cement', description: 'All types of cement and binding materials' },
  { name: 'Paints', description: 'Interior and exterior paints and coatings' },
  { name: 'Plumbing', description: 'Pipes, fittings, and plumbing accessories' },
  { name: 'Electrical', description: 'Wires, switches, and electrical components' },
  { name: 'Hardware', description: 'Nails, screws, hinges, and general hardware' },
  { name: 'Sanitaryware', description: 'Toilets, basins, and bathroom fixtures' },
  { name: 'Wood & Laminates', description: 'Plywood, MDF, and laminate sheets' },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Transaction.deleteMany({});
    console.log('Cleared existing data');

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`Created ${createdCategories.length} categories`);

    // Create sample products
    const products = [
      // Tiles
      {
        sku: 'TL-001',
        name: 'Italian Marble 2x2 ft',
        description: 'Premium Italian marble tiles for flooring',
        category: createdCategories[0]._id,
        currentStock: 150,
        unit: 'sqft',
        costPrice: 120,
        sellingPrice: 180,
        minStockLevel: 50,
        location: 'Warehouse A - Section 1',
        lastSaleDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        totalSold: 320,
        healthScore: 85,
      },
      {
        sku: 'TL-002',
        name: 'Ceramic Floor Tile 1x1 ft',
        description: 'Standard ceramic tiles for kitchen and bathroom',
        category: createdCategories[0]._id,
        currentStock: 500,
        unit: 'sqft',
        costPrice: 35,
        sellingPrice: 55,
        minStockLevel: 100,
        location: 'Warehouse A - Section 1',
        lastSaleDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        totalSold: 1500,
        healthScore: 92,
      },
      {
        sku: 'TL-003',
        name: 'Vitrified Tile 2x4 ft',
        description: 'Large format vitrified tiles',
        category: createdCategories[0]._id,
        currentStock: 200,
        unit: 'sqft',
        costPrice: 85,
        sellingPrice: 130,
        minStockLevel: 50,
        location: 'Warehouse A - Section 2',
        lastSaleDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
        totalSold: 50,
        healthScore: 25,
      },
      // Cement
      {
        sku: 'CM-001',
        name: 'OPC Cement 50kg',
        description: 'Ordinary Portland Cement - 53 Grade',
        category: createdCategories[1]._id,
        currentStock: 5,
        unit: 'bag',
        costPrice: 350,
        sellingPrice: 420,
        minStockLevel: 20,
        location: 'Warehouse B',
        lastSaleDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        totalSold: 800,
        healthScore: 65,
      },
      {
        sku: 'CM-002',
        name: 'PPC Cement 50kg',
        description: 'Portland Pozzolana Cement',
        category: createdCategories[1]._id,
        currentStock: 45,
        unit: 'bag',
        costPrice: 320,
        sellingPrice: 390,
        minStockLevel: 30,
        location: 'Warehouse B',
        lastSaleDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        totalSold: 1200,
        healthScore: 88,
      },
      // Paints
      {
        sku: 'PT-001',
        name: 'Emulsion Paint 20L White',
        description: 'Interior wall emulsion paint',
        category: createdCategories[2]._id,
        currentStock: 80,
        unit: 'pcs',
        costPrice: 1800,
        sellingPrice: 2400,
        minStockLevel: 20,
        location: 'Warehouse A - Section 3',
        lastSaleDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        totalSold: 200,
        healthScore: 72,
      },
      {
        sku: 'PT-002',
        name: 'Exterior Paint 10L',
        description: 'Weather-resistant exterior paint',
        category: createdCategories[2]._id,
        currentStock: 35,
        unit: 'pcs',
        costPrice: 2200,
        sellingPrice: 2900,
        minStockLevel: 15,
        location: 'Warehouse A - Section 3',
        lastSaleDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        totalSold: 30,
        healthScore: 18,
      },
      // Plumbing
      {
        sku: 'PL-001',
        name: 'PVC Pipe 4 inch 10ft',
        description: 'UPVC drainage pipe',
        category: createdCategories[3]._id,
        currentStock: 200,
        unit: 'pcs',
        costPrice: 180,
        sellingPrice: 250,
        minStockLevel: 50,
        location: 'Warehouse C',
        lastSaleDate: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000),
        totalSold: 80,
        healthScore: 22,
      },
      {
        sku: 'PL-002',
        name: 'CPVC Pipe 1 inch 10ft',
        description: 'Hot water CPVC pipe',
        category: createdCategories[3]._id,
        currentStock: 120,
        unit: 'pcs',
        costPrice: 220,
        sellingPrice: 320,
        minStockLevel: 40,
        location: 'Warehouse C',
        lastSaleDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        totalSold: 350,
        healthScore: 78,
      },
      // Electrical
      {
        sku: 'EL-001',
        name: 'Copper Wire 2.5mm 90m',
        description: 'FR PVC insulated copper wire',
        category: createdCategories[4]._id,
        currentStock: 60,
        unit: 'pcs',
        costPrice: 4500,
        sellingPrice: 5800,
        minStockLevel: 20,
        location: 'Warehouse D',
        lastSaleDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        totalSold: 180,
        healthScore: 90,
      },
      {
        sku: 'EL-002',
        name: 'Modular Switch Board 8M',
        description: '8 module switch board with cover',
        category: createdCategories[4]._id,
        currentStock: 8,
        unit: 'pcs',
        costPrice: 450,
        sellingPrice: 650,
        minStockLevel: 15,
        location: 'Warehouse D',
        lastSaleDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        totalSold: 95,
        healthScore: 55,
      },
      // Hardware
      {
        sku: 'HW-001',
        name: 'Door Hinges SS 4 inch',
        description: 'Stainless steel butt hinges - pair',
        category: createdCategories[5]._id,
        currentStock: 300,
        unit: 'pcs',
        costPrice: 120,
        sellingPrice: 180,
        minStockLevel: 100,
        location: 'Warehouse E',
        lastSaleDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        totalSold: 650,
        healthScore: 88,
      },
      // Sanitaryware
      {
        sku: 'SW-001',
        name: 'Ceramic Wash Basin',
        description: 'Wall mounted ceramic wash basin',
        category: createdCategories[6]._id,
        currentStock: 25,
        unit: 'pcs',
        costPrice: 1200,
        sellingPrice: 1800,
        minStockLevel: 10,
        location: 'Warehouse F',
        lastSaleDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        totalSold: 80,
        healthScore: 70,
      },
      {
        sku: 'SW-002',
        name: 'Western Toilet Set',
        description: 'Complete western toilet with cistern',
        category: createdCategories[6]._id,
        currentStock: 12,
        unit: 'pcs',
        costPrice: 4500,
        sellingPrice: 6500,
        minStockLevel: 5,
        location: 'Warehouse F',
        lastSaleDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        totalSold: 35,
        healthScore: 58,
      },
      // Wood & Laminates
      {
        sku: 'WD-001',
        name: 'Plywood 8x4 ft 18mm',
        description: 'BWR grade plywood',
        category: createdCategories[7]._id,
        currentStock: 40,
        unit: 'pcs',
        costPrice: 1800,
        sellingPrice: 2400,
        minStockLevel: 15,
        location: 'Warehouse G',
        lastSaleDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        totalSold: 120,
        healthScore: 75,
      },
    ];

    const createdProducts = await Product.insertMany(products);
    console.log(`Created ${createdProducts.length} products`);

    // Create sample transactions for the last 30 days
    const transactions = [];
    const transactionTypes = ['STOCK_IN', 'STOCK_OUT', 'STOCK_OUT', 'STOCK_OUT']; // More sales than purchases

    for (const product of createdProducts) {
      // Create 5-15 random transactions per product
      const numTransactions = Math.floor(Math.random() * 10) + 5;

      for (let i = 0; i < numTransactions; i++) {
        const type = transactionTypes[Math.floor(Math.random() * transactionTypes.length)] as 'STOCK_IN' | 'STOCK_OUT';
        const quantity = Math.floor(Math.random() * 20) + 1;
        const daysAgo = Math.floor(Math.random() * 30);
        const transactionDate = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

        transactions.push({
          product: product._id,
          type,
          quantity,
          previousStock: product.currentStock,
          newStock: type === 'STOCK_IN' ? product.currentStock + quantity : Math.max(0, product.currentStock - quantity),
          notes: type === 'STOCK_IN' ? 'Supplier delivery' : 'Customer sale',
          createdAt: transactionDate,
          updatedAt: transactionDate,
        });
      }
    }

    await Transaction.insertMany(transactions);
    console.log(`Created ${transactions.length} transactions`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
