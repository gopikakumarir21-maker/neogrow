import express from "express";
import {
  createAppointment,
  getAppointmentsByParent,
  getAppointmentsByDoctor,
  getAppointmentsByChild,
  updateAppointmentStatus,
    getAllAppointments 
} from "../controllers/appointmentcontroller.js";

const router = express.Router();

router.post("/", createAppointment);
router.get("/parent/:parentId", getAppointmentsByParent);
router.get("/doctor/:doctorId", getAppointmentsByDoctor);
router.get("/child/:childId", getAppointmentsByChild);
router.put("/status/:id", updateAppointmentStatus);
router.get("/admin/all", getAllAppointments);


export default router;
