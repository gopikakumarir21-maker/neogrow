import express from "express";
import {
  createVaccination,
  getVaccinationsByChild,
  updateVaccinationStatus
} from "../controllers/vaccinationcontroller.js";

const router = express.Router();

router.post("/create", createVaccination);
router.get("/child/:childId", getVaccinationsByChild);
router.put("/status/:id", updateVaccinationStatus);

export default router;
