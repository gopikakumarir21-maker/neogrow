import Vaccination from "../models/vaccination.js";
import { createNotification } from "../controllers/notificationcontroller.js";
import moment from "moment";

// CREATE VACCINATION
export const createVaccination = async (req, res) => {
  try {
    const vaccine = await Vaccination.create(req.body);

    // 🔔 SEND NOTIFICATION ABOUT SCHEDULED VACCINE
    await createNotification({
      parent: req.body.parent,
      child: req.body.child,
      type: "vaccination",
      title: "New Vaccination Scheduled",
      message: `A new vaccination (${req.body.vaccineName}) is scheduled for your child. 
                Due: ${moment(req.body.dueDate).format("DD MMM YYYY")}`,
      dueDate: req.body.dueDate
    });

    return res.json({ success: true, vaccine });

  } catch (err) {
    console.log("❌ ERROR in createVaccination:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};


// GET VACCINATIONS OF CHILD
export const getVaccinationsByChild = async (req, res) => {
  try {
    const vaccines = await Vaccination.find({ child: req.params.childId })
      .sort({ createdAt: -1 });

    return res.json({ success: true, vaccinations: vaccines });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


// UPDATE STATUS
export const updateVaccinationStatus = async (req, res) => {
  try {
    const updated = await Vaccination.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    return res.json({ success: true, vaccination: updated });

  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
