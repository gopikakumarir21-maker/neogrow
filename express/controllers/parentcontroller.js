import Parent from "../models/parent.js";
import User from "../models/user.js";
import Doctor from "../models/Doctor.js";
import bcrypt from "bcryptjs";
import { sendMail } from "../utils/sendMail.js";

// REGISTER PARENT
export const registerParent = async (req, res) => {
  try {
    const data = req.body;

    const parentUserId = "P" + Math.floor(100000 + Math.random() * 900000);
    const passwordPlain = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedPassword = await bcrypt.hash(passwordPlain, 10);

    // Create login user
    const loginUser = await User.create({
      email: data.email,
      password: hashedPassword,
      userType: "parent",
    });

    const newParent = await Parent.create({
      ...data,
      loginRef: loginUser._id,
      parentUserId,
      password: passwordPlain,
    });

    const emailMessage = `
Hello ${data.name},

Your Parent Login is Ready!

Login ID : ${parentUserId}
Password : ${passwordPlain}

Regards,
Hospital Team
    `;

    const mailResult = await sendMail(
      data.email,
      "Parent Login Details",
      emailMessage
    );

    res.json({
      success: true,
      message: mailResult.success
        ? "Parent registered & login details sent to email"
        : "Parent registered but email failed",
      parent: newParent,
      mail: mailResult
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// EDIT PARENT
export const editParent = async (req, res) => {
  try {
    const parent = await Parent.findById(req.params.id);
    if (!parent) return res.status(404).json({ error: "Parent not found" });

    // Update login credentials in User collection
    if (parent.loginRef) {
      const updateLogin = {};

      if (req.body.email) updateLogin.email = req.body.email;
      if (req.body.password) {
        updateLogin.password = await bcrypt.hash(req.body.password, 10);
      }

      if (Object.keys(updateLogin).length > 0) {
        await User.findByIdAndUpdate(parent.loginRef, updateLogin);
      }
    }

    // Update parent table
    const updatedParent = await Parent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedParent);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE PARENT
export const deleteParent = async (req, res) => {
  try {
    const parent = await Parent.findByIdAndDelete(req.params.id);
    if (!parent) return res.status(404).json({ error: "Parent not found" });

    if (parent.loginRef) {
      await User.findByIdAndDelete(parent.loginRef);
    }

    res.json({ message: "Parent & login deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllParents = async (req, res) => {
  try {
    const parents = await Parent.find();
    res.json({ success: true, parents });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};



export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json({ success: true, doctors });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
};