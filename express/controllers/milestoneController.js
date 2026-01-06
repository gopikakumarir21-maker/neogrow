// controllers/milestonecontroller.js
import Milestone from "../models/Milestone.js";
import Appointment from "../models/appointment.js";
import Child from "../models/child.js";
import { createNotification } from "./notificationcontroller.js";

// CREATE or UPDATE milestone for a child + ageGroup
export const upsertMilestone = async (req, res) => {
  try {
    const {
      child,
      doctor,
      ageGroup,
      physical,
      cognitive,
      emotional,
      speech,
      social,
      notesForParents,
      therapyPlanText
    } = req.body;

    if (!child || !doctor || !ageGroup) {
      return res.json({ success: false, message: "Missing required fields" });
    }

    // Check if appointment is approved
    const appointment = await Appointment.findOne({ child, doctor });

    if (!appointment || appointment.status !== "approved") {
      return res.json({
        success: false,
        message: "Milestones can only be added for APPROVED appointments."
      });
    }

    const existing = await Milestone.findOne({ child, doctor, ageGroup });

    let milestone;
    if (existing) {
      existing.physical = physical;
      existing.cognitive = cognitive;
      existing.emotional = emotional;
      existing.speech = speech;
      existing.social = social;
      existing.notesForParents = notesForParents;
      existing.therapyPlanText = therapyPlanText;
      milestone = await existing.save();
    } else {
      milestone = await Milestone.create({
        child,
        doctor,
        ageGroup,
        physical,
        cognitive,
        emotional,
        speech,
        social,
        notesForParents,
        therapyPlanText
      });
    }

    // ⭐ Find child's parent
    const childDoc = await Child.findById(child).select("parent name");
    if (childDoc && childDoc.parent) {
      await createNotification({
        parent: childDoc.parent,
        child: childDoc._id,
        type: "milestone",
        title: `Milestone updated (${ageGroup})`,
        message: `Doctor updated development milestones for ${childDoc.name} (${ageGroup}).`,
        dueDate: null
      });
    }

    return res.json({ success: true, milestone });

  } catch (err) {
    console.error("Upsert milestone error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET milestones by child (parent view)
export const getMilestonesByChild = async (req, res) => {
  try {
    const { childId } = req.params;

    const milestones = await Milestone.find({ child: childId })
      .populate("doctor")
      .sort({ createdAt: -1 });

    return res.json({ success: true, milestones });

  } catch (err) {
    console.error("Get milestones by child error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET milestones by doctor
export const getMilestonesByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;

    const milestones = await Milestone.find({ doctor: doctorId })
      .populate("child")
      .sort({ createdAt: -1 });

    return res.json({ success: true, milestones });

  } catch (err) {
    console.error("Get milestones by doctor error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
