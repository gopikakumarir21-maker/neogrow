import Child from "../models/child.js";
import Parent from "../models/parent.js";
import Appointment from "../models/appointment.js";   // ⭐ FIXED (missing import)

// ADD CHILD
export const addChild = async (req, res) => {
  try {
    const data = req.body;

    const child = await Child.create({
      parent: data.parentId,
      name: data.name,
      gender: data.gender,
      dob: data.dob,
      bloodGroup: data.bloodGroup,
      medicalHistory: data.medicalHistory,
      allergies: data.allergies,
      chronicConditions: data.chronicConditions
    });

    res.json({ success: true, child });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// GET CHILDREN OF ONE PARENT
export const getChildrenByParent = async (req, res) => {
  try {
    const parentId = req.params.parentId;

    const children = await Child.find({ parent: parentId })
      .sort({ createdAt: -1 });

    res.json({ success: true, children });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// GET SINGLE CHILD
export const getChildById = async (req, res) => {
  try {
    const child = await Child.findById(req.params.id);

    if (!child) return res.status(404).json({
      success: false,
      message: "Child not found"
    });

    res.json({ success: true, child });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// UPDATE CHILD
export const updateChild = async (req, res) => {
  try {
    const updated = await Child.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ success: true, child: updated });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// GET ALL CHILDREN
export const getAllChildren = async (req, res) => {
  try {
    const children = await Child.find().populate("parent");
    res.json({ success: true, children });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// DELETE CHILD
export const deleteChild = async (req, res) => {
  try {
    await Child.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Child deleted successfully" });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// ⭐ GET CHILDREN LINKED TO A DOCTOR (via appointments)
// ⭐ GET CHILDREN LINKED TO A DOCTOR (via appointments)
export const getChildrenByDoctor = async (req, res) => {
  try {
    const doctorId = req.params.doctorId;

    const appointments = await Appointment.find({ doctor: doctorId })
      .populate({
        path: "child",
        populate: { path: "parent" }   // ⭐ CRITICAL FIX
      });

    const uniqueChildren = [];
    const childMap = new Set();

    appointments.forEach(a => {
      if (a.child && !childMap.has(a.child._id.toString())) {
        childMap.add(a.child._id.toString());
        uniqueChildren.push(a.child);
      }
    });

    return res.json({ success: true, children: uniqueChildren });

  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

