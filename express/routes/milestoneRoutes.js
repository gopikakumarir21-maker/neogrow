// express/routes/milestoneRoutes.js
import express from "express";
import {
  upsertMilestone,
  getMilestonesByChild,
  getMilestonesByDoctor
} from "../controllers/milestoneController.js";

const router = express.Router();

// Doctor creates/updates milestone
router.post("/", upsertMilestone);

// Parent view – milestones for one child
router.get("/child/:childId", getMilestonesByChild);

// Doctor view – all milestones he added
router.get("/doctor/:doctorId", getMilestonesByDoctor);

export default router;
