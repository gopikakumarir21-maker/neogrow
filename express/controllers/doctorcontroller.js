import User from "../models/user.js";
import Doctor from "../models/Doctor.js";
import bcrypt from "bcryptjs";

// ===============================
// REGISTER DOCTOR (ADMIN ONLY)
// ===============================
export const registerDoctor = async (req, res) => {
  try {
    const data = req.body;

    // Check email exists
    const exists = await User.findOne({ email: data.email });
    if (exists)
      return res.json({ success: false, message: "Email already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create login user (for doctor login)
    const loginUser = await User.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: hashedPassword,
      userType: "doctor"
    });

    // Save full doctor details
    const doctor = await Doctor.create({
      ...data,
      loginRef: loginUser._id
    });

    res.json({
      success: true,
      message: "Doctor Registered Successfully",
      doctor
    });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};

// ===============================
// GET ALL DOCTORS
// ===============================
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json({ success: true, doctors });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};

// ===============================
// UPDATE DOCTOR
// ===============================
export const updateDoctor = async (req, res) => {
  try {
    const updated = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ success: true, updated });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};

// ===============================
// DELETE DOCTOR
// ===============================
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor)
      return res.json({ success: false, message: "Doctor not found" });

    // Delete linked login user
    if (doctor.loginRef) {
      await User.findByIdAndDelete(doctor.loginRef);
    }

    // Delete doctor record
    await Doctor.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Doctor Deleted Successfully" });

  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};
