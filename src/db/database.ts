const mongoose = require("mongoose");
require("dotenv").config(); // Load environment variables from .env file

const dbURI = process.env.DB_URI; // Use the DB_URI from the .env file

export const connectDB = async () => {
  try {
    await mongoose.connect(dbURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

connectDB();
