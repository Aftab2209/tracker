import mongoose, { Schema, Document } from 'mongoose';

export interface ICounter extends Document {
  _id: string;
  title: string;
  emoji: string;
  color: string;
  type: 'product' | 'event' | 'habit' | 'career' | 'person' | 'custom';
  startDate: Date;
  endDate: Date | null;
  status: 'active' | 'closed';
  purchasePrice?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const counterSchema = new Schema<ICounter>(
  {
    title: {
      type: String,
      required: true,
    },
    emoji: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['product', 'event', 'habit', 'career', 'person', 'custom'],
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['active', 'closed'],
      default: 'active',
    },
    purchasePrice: {
      type: Number,
      default: 0,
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

export const Counter = mongoose.models.Counter || mongoose.model<ICounter>('Counter', counterSchema);
