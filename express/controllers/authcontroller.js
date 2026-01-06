// controllers/authcontroller.js
import User from "../models/user.js";
import Parent from "../models/parent.js";
import Doctor from "../models/Doctor.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ==============================
// 📌 GET ALL USERS + COUNTS
// ==============================
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    const parentCount = await Parent.countDocuments();
    const doctorCount = await User.countDocuments({ userType: "doctor" });
    const adminCount = await User.countDocuments({ userType: "admin" });

    res.json({
      success: true,
      users,
      counts: {
        parents: parentCount,
        doctors: doctorCount,
        admins: adminCount,
      }
    });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};

// ==============================
// 📌 REGISTER USER (Admin creates generic user – rarely used here)
// ==============================
export const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, userType } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      userType
    });

    await user.save();

    res.json({
      success: true,
      message: "User Registered Successfully"
    });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};



// ==============================
// LOGIN → Parent / Doctor / Admin
// ==============================
export const loginUser = async (req, res) => {
  try {
    const { emailOrId, password } = req.body;

    // 1️⃣ TRY PARENT LOGIN
    const parent = await Parent.findOne({
      $or: [{ email: emailOrId }, { parentUserId: emailOrId }]
    });

    if (parent) {
      if (parent.password !== password) {
        return res.json({ success: false, message: "Invalid password" });
      }

      return res.json({
        success: true,
        userType: "parent",
        parent
      });
    }

    // 2️⃣ TRY ADMIN / DOCTOR USER LOGIN
    const user = await User.findOne({ email: emailOrId });

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.json({ success: false, message: "Invalid password" });
    }

    // ⭐ 3️⃣ DOCTOR LOGIN — MUST RETURN DOCTOR DOCUMENT
    if (user.userType === "doctor") {
      const doctor = await Doctor.findOne({ loginRef: user._id });

      if (!doctor) {
        return res.json({
          success: false,
          message: "Doctor profile not found!"
        });
      }

      // 🔥 RETURN THE DOCTOR DOCUMENT WITH _id
      return res.json({
        success: true,
        userType: "doctor",
        doctor
      });
    }

    // ⭐ 4️⃣ ADMIN LOGIN
    if (user.userType === "admin") {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });

      return res.json({
        success: true,
        userType: "admin",
        token
      });
    }

  } catch (err) {
    return res.json({ success: false, error: err.message });
  }
};
// ==============================
// 📌 LOGOUT
// ==============================
export const logoutUser = async (req, res) => {
  try {
    return res.json({
      success: true,
      message: "Logged out successfully"
    });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};
