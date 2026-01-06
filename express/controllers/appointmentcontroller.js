// controllers/appointmentcontroller.js
import mongoose from "mongoose";
import Appointment from "../models/appointment.js";
import Doctor from "../models/Doctor.js";
import Growth from "../models/Growth.js";
import { createNotification } from "./notificationcontroller.js";

// =====================
// CREATE APPOINTMENT
// =====================
export const createAppointment = async (req, res) => {
  try {
    const { doctor, child, parent, date, time, notes } = req.body;

    if (!doctor || !child || !parent || !date || !time) {
      return res.json({ success: false, message: "Missing fields" });
    }

    // Check for conflict
    const conflict = await Appointment.findOne({ doctor, date, time });
    if (conflict) {
      return res.json({
        success: false,
        message: "This slot is already booked."
      });
    }

    const appt = await Appointment.create({
      doctor,
      child,
      parent,
      date,
      time,
      notes,
      status: "pending"   // ⭐ default
    });

    // ⭐ Fetch doctor name for notification
    const doctorDoc = await Doctor.findById(doctor).select("name hospital");

    // ⭐ Create notification for parent
await createNotification({
  parent,
  child,
  appointment: appt._id,
  type: "appointment",
  title: "Appointment booked",
  message: `Appointment with Dr. ${doctorDoc?.name} on ${date} at ${time}`,
  dueDate: new Date(date)
});


    return res.json({ success: true, appointment: appt });

  } catch (err) {
    console.error("createAppointment error:", err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// =====================
// GET APPOINTMENTS BY DOCTOR
// =====================
export const getAppointmentsByDoctor = async (req, res) => {
  try {
    const doctorId = req.params.doctorId;
    console.log("📥 Doctor ID from URL:", doctorId);

    const appointments = await Appointment.find({ doctor: doctorId })
      .populate("child")
      .populate("parent")
      .sort({ createdAt: -1 });

    console.log("📤 Appointments found:", appointments.length);

    return res.json({ success: true, appointments });

  } catch (err) {
    console.error("getAppointmentsByDoctor error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// =====================
// GET APPOINTMENTS BY PARENT
// =====================
export const getAppointmentsByParent = async (req, res) => {
  try {
    const parentId = req.params.parentId;

    const appointments = await Appointment.find({ parent: parentId })
      .populate("doctor")
      .populate("child")
      .sort({ createdAt: -1 });

    return res.json({ success: true, appointments });

  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// =====================
// GET APPOINTMENTS BY CHILD
// =====================
export const getAppointmentsByChild = async (req, res) => {
  try {
    const childId = req.params.childId;

    const appointments = await Appointment.find({ child: childId })
      .populate("doctor")
      .populate("parent")
      .sort({ createdAt: -1 });

    return res.json({ success: true, appointments });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// =====================
// UPDATE APPOINTMENT STATUS (approved / rejected)
// =====================
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.json({ success: false, message: "Invalid status" });
    }

    const updated = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("child").populate("parent").populate("doctor");

    if (!updated) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    // ⭐ Notification text based on status
    const msg =
      status === "approved"
        ? `Your appointment with Dr. ${updated.doctor?.name} on ${updated.date} at ${updated.time} has been APPROVED.`
        : `Your appointment with Dr. ${updated.doctor?.name} on ${updated.date} at ${updated.time} has been REJECTED.`;

    // ⭐ Create notification for parent
    await createNotification({
      parent: updated.parent._id,
      child: updated.child._id,
      appointment: updated._id,
      type: "appointment",
      title: `Appointment ${status}`,
      message: msg,
      dueDate: new Date(updated.date)
    });

    return res.json({ success: true, appointment: updated });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// =====================
// GROWTH CONTROLLERS (unchanged, optional notifications later)
// =====================
export const addGrowth = async (req, res) => {
  try {
    const record = await Growth.create(req.body);
    res.json({ success: true, record });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getGrowthByChild = async (req, res) => {
  try {
    const list = await Growth.find({ child: req.params.childId }).sort("createdAt");
    res.json({ success: true, growth: list });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateGrowth = async (req, res) => {
  try {
    const updated = await Growth.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ⭐ ADMIN — GET ALL APPOINTMENTS
export const getAllAppointments = async (req, res) => {
  try {
    const appoints = await Appointment.find()
      .populate("parent")
      .populate("child")
      .populate("doctor")
      .sort({ date: -1 });

    res.json({ success: true, appointments: appoints });

  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};


