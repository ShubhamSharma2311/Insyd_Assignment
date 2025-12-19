import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  sku: string;
  name: string;
  description: string;
  category: mongoose.Types.ObjectId;
  currentStock: number;
  unit: string;
  costPrice: number;
  sellingPrice: number;
  minStockLevel: number;
  location: string;
  lastSaleDate: Date | null;
  totalSold: number;
  healthScore: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    currentStock: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    unit: {
      type: String,
      required: true,
      default: 'pcs',
      enum: ['pcs', 'kg', 'sqft', 'meter', 'liter', 'bag', 'box'],
    },
    costPrice: {
      type: Number,
      required: true,
      min: [0, 'Cost price cannot be negative'],
    },
    sellingPrice: {
      type: Number,
      required: true,
      min: [0, 'Selling price cannot be negative'],
    },
    minStockLevel: {
      type: Number,
      default: 10,
      min: [0, 'Minimum stock level cannot be negative'],
    },
    location: {
      type: String,
      default: 'Warehouse A',
    },
    lastSaleDate: {
      type: Date,
      default: null,
    },
    totalSold: {
      type: Number,
      default: 0,
      min: 0,
    },
    healthScore: {
      type: Number,
      default: 50,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
ProductSchema.index({ category: 1 });
ProductSchema.index({ healthScore: 1 });
ProductSchema.index({ currentStock: 1 });

export default mongoose.model<IProduct>('Product', ProductSchema);
