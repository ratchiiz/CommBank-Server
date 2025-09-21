import { Schema, model } from 'mongoose';

const goalSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'name of goal is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    targetAmount: {
      type: Number,
      required: [true, 'target amount is required'],
    },
    currentAmount: {
      type: Number,
      default: 0,
    },
    targetDate: {
      type: Date,
      required: [true, 'target date is required'],
    },
    icon: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Goal = model('Goal', goalSchema);