import { User } from "../handlers/users";

export const uploadImage = async (req, res) => {
  try {
    const { userId, base64 } = req.body;

    // Validate input
    if (!userId || !base64) {
      return res.status(400).json({
        error: "Missing required fields: userId or base64.",
      });
    }

    // Check if user exists and update with base64 data
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }
    // Update user with base64 image data
    user.imgUrl = base64;
    await user.save();

    res.status(200).json({
      message: "User image uploaded successfully!",
      user: user,
    });
  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).json({ error: "Failed to upload user image." });
  }
};
