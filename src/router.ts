import { Router } from "express";
import { getAllProducts } from "./modules/product";
const multer = require("multer");
const Profile = require("./model/profile"); // adjust path if needed
const router = Router();
// Get products by category
router.get("/product/:category", getAllProducts);
import { checkOut, checkOutdetails } from "./modules/checkout";
import mongoose from "mongoose";
import { checkoutSchema } from "./model/checkoutSchema";
import { User } from "./handlers/users";
import dotenv from "dotenv";
import { uploadImage } from "./modules/profileImage";
dotenv.config();
router.post("/checkout", checkOut);
router.get("/product", async (req, res) => {
  return res.json({
    message: "Welcome to products API",
  });
});
router.post("/checkoutdetail", checkOutdetails);
router.post("/uploadUserImage", uploadImage);
router.post("/fetchImage", async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "Image fetched successfully",
      imgUrl: user.imgUrl,
    });
  } catch (error) {
    console.error("Error fetching image:", error);
    res.status(500).json({ error: "Failed to fetch user image" });
  }
});

export default router;
