import mongoose from "mongoose";
import app from "./server";
import { connectDB } from "./db/database";

// Start Server after DB Connection
connectDB().then(() => {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
