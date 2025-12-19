import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Inventory Management System API',
      version: '1.0.0',
      description: 'A comprehensive inventory management system API with product tracking, transactions, and analytics',
      contact: {
        name: 'API Support',
        email: 'support@inventory.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        Category: {
          type: 'object',
          required: ['name'],
          properties: {
            _id: {
              type: 'string',
              description: 'Category ID',
              example: '507f1f77bcf86cd799439011',
            },
            name: {
              type: 'string',
              description: 'Category name',
              example: 'Electronics',
            },
            description: {
              type: 'string',
              description: 'Category description',
              example: 'Electronic products and accessories',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Product: {
          type: 'object',
          required: ['sku', 'name', 'category', 'costPrice', 'sellingPrice'],
          properties: {
            _id: {
              type: 'string',
              description: 'Product ID',
              example: '507f1f77bcf86cd799439012',
            },
            sku: {
              type: 'string',
              description: 'Stock Keeping Unit (unique identifier)',
              example: 'PROD-001',
            },
            name: {
              type: 'string',
              description: 'Product name',
              example: 'Wireless Mouse',
            },
            description: {
              type: 'string',
              description: 'Product description',
              example: 'Ergonomic wireless mouse with USB receiver',
            },
            category: {
              type: 'string',
              description: 'Category ID reference',
              example: '507f1f77bcf86cd799439011',
            },
            currentStock: {
              type: 'number',
              description: 'Current stock quantity',
              example: 50,
              minimum: 0,
            },
            unit: {
              type: 'string',
              description: 'Unit of measurement',
              enum: ['pcs', 'kg', 'sqft', 'meter', 'liter', 'bag', 'box'],
              example: 'pcs',
            },
            costPrice: {
              type: 'number',
              description: 'Cost price per unit',
              example: 15.99,
              minimum: 0,
            },
            sellingPrice: {
              type: 'number',
              description: 'Selling price per unit',
              example: 29.99,
              minimum: 0,
            },
            minStockLevel: {
              type: 'number',
              description: 'Minimum stock level threshold',
              example: 10,
              minimum: 0,
            },
            location: {
              type: 'string',
              description: 'Storage location',
              example: 'Warehouse A',
            },
            lastSaleDate: {
              type: 'string',
              format: 'date-time',
              description: 'Date of last sale',
              nullable: true,
            },
            totalSold: {
              type: 'number',
              description: 'Total quantity sold',
              example: 150,
              minimum: 0,
            },
            healthScore: {
              type: 'number',
              description: 'Product health score (0-100)',
              example: 75,
              minimum: 0,
              maximum: 100,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Transaction: {
          type: 'object',
          required: ['product', 'type', 'quantity'],
          properties: {
            _id: {
              type: 'string',
              description: 'Transaction ID',
              example: '507f1f77bcf86cd799439013',
            },
            product: {
              type: 'string',
              description: 'Product ID reference',
              example: '507f1f77bcf86cd799439012',
            },
            type: {
              type: 'string',
              description: 'Transaction type',
              enum: ['STOCK_IN', 'STOCK_OUT', 'DAMAGED', 'ADJUSTED'],
              example: 'STOCK_IN',
            },
            quantity: {
              type: 'number',
              description: 'Quantity involved in transaction',
              example: 20,
              minimum: 1,
            },
            previousStock: {
              type: 'number',
              description: 'Stock level before transaction',
              example: 30,
            },
            newStock: {
              type: 'number',
              description: 'Stock level after transaction',
              example: 50,
            },
            notes: {
              type: 'string',
              description: 'Additional notes',
              example: 'New shipment received',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Transaction timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message',
              example: 'Resource not found',
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Categories',
        description: 'Category management endpoints',
      },
      {
        name: 'Products',
        description: 'Product management endpoints',
      },
      {
        name: 'Transactions',
        description: 'Transaction management endpoints',
      },
      {
        name: 'Analytics',
        description: 'Analytics and reporting endpoints',
      },
      {
        name: 'Health',
        description: 'Health check endpoint',
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/index.ts'], // Path to the API routes
};

export const swaggerSpec = swaggerJsdoc(options);
