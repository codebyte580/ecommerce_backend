// // User Schema & Model
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { createJWT, hashPassword } from "../modules/auth";

export const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profileurl: { type: String, required: false },
  imgUrl: { type: String, required: false },
});

export const User = mongoose.model("Users", userSchema);
export const createNewUser = async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" }); // ✅ Fix: Added `return`
    }

    // Hash password
    const hashedPassword = await hashPassword(password); // Ensure to await the hashing
    // Save new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      phone,
    });
    await newUser.save();

    // Generate JWT Token
    const token = createJWT(newUser);

    res
      .status(200)
      .json({ status: "success", message: "User created successfully", token }); // Updated response to include status
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};
export const SignIn = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  const isMatch = await bcrypt.compare(password, user.password); // Compare provided password with stored hashed password
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  // Generate JWT Token
  const token = createJWT(user);
  res.status(200).json({
    message: "Sign in successful",
    token,
    status: "success",
    username: user.username,
    userId: user.id,
    phone: user.phone,
  }); // Successful sign in response
};
