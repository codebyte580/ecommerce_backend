import mongoose from "mongoose";
import { checkoutSchema } from "../model/checkoutSchema";

// Create model
const Checkout = mongoose.model("Checkout", checkoutSchema);

// Controller to handle adding a checkout
export const checkOut = async (req, res) => {
  const { userId, checkouts, address, cardNumber, phone } = req.body;

  if (!userId) {
    return res.status(400).json({ message: "Please provide a userId" });
  }

  if (!checkouts || !Array.isArray(checkouts) || checkouts.length === 0) {
    return res.status(400).json({ message: "Please provide checkout data" });
  }

  try {
    const newCheckout = new Checkout({
      userId,
      checkouts,
      address,
      cardNumber,
      phone,
    });

    const savedCheckout = await newCheckout.save();

    res.status(200).json({
      status: "success",
      message: "Checkout data saved successfully",
      data: savedCheckout,
    });
  } catch (error) {
    console.error("Checkout Error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};
export const checkOutdetails = async (req, res) => {
  const { userId } = req.body;
  try {
    const checkouts = await Checkout.find({ id: userId });
    res.status(200).json({
      message: "sucess",
      data: checkouts,
    });
  } catch (e) {
    throw e;
  }
};
