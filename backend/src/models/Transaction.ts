import mongoose, { Document, Schema } from 'mongoose';

export type TransactionType = 'STOCK_IN' | 'STOCK_OUT' | 'DAMAGED' | 'ADJUSTED';

export interface ITransaction extends Document {
  product: mongoose.Types.ObjectId;
  type: TransactionType;
  quantity: number;
  previousStock: number;
  newStock: number;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema = new Schema<ITransaction>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'Product is required'],
    },
    type: {
      type: String,
      required: [true, 'Transaction type is required'],
      enum: ['STOCK_IN', 'STOCK_OUT', 'DAMAGED', 'ADJUSTED'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
    },
    previousStock: {
      type: Number,
      required: true,
    },
    newStock: {
      type: Number,
      required: true,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
TransactionSchema.index({ product: 1 });
TransactionSchema.index({ createdAt: -1 });
TransactionSchema.index({ type: 1 });

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
