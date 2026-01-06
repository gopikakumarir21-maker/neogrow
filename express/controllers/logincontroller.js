import User from "../models/user.js";
import Parent from "../models/parent.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginUser = async (req, res) => {
  try {
    const { emailOrId, password } = req.body;

    // 1️⃣ TRY ADMIN / DOCTOR LOGIN
    let user = await User.findOne({ email: emailOrId });

    // If not found → try parent login
    if (!user) {
      const parent = await Parent.findOne({
        $or: [{ email: emailOrId }, { parentUserId: emailOrId }]
      });

      if (!parent)
        return res.json({ success: false, message: "User not found" });

      // Parent password is PLAIN
      if (parent.password !== password)
        return res.json({ success: false, message: "Invalid password" });

      return res.json({
        success: true,
        message: "Parent Login Success",
        userType: "parent",
        parentUserId: parent.parentUserId,
        parent
      });
    }

    // 2️⃣ ADMIN / DOCTOR PASSWORD CHECK (HASHED)
    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return res.json({ success: false, message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      success: true,
      message: "Login Success",
      token,
      userType: user.userType,
    });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};
