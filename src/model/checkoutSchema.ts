import mongoose from "mongoose";

// Define a sub-schema for individual checkout items
const itemSchema = new mongoose.Schema(
  {
    name: String,
    imageUrl: String,
    price: Number,
    size: String,
    quantity: Number,
    unitPrice: Number,
    totalPrice: Number,
  },
  { _id: false } // Disabling _id for nested items (optional)
);

// Main checkout schema
export const checkoutSchema = new mongoose.Schema(
  {
    userId: { type: Number, required: true },
    checkouts: {
      type: [itemSchema] as any, // Allow flexibility in checkouts type
      required: true,
    },
    address: { type: String },
    cardNumber: { type: String },
    phone: { type: String },
  },
  { timestamps: true }
);

// checkoutSchema.index({ "checkouts.productId": 1 }, { unique: false });
