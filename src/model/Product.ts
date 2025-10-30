// models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  // Add other fields as needed
});

export default mongoose.model("Product", productSchema);
