import express from "express";
import {
  addGrowth,
  getGrowthByChild,
  updateGrowth
} from "../controllers/growthController.js";

const router = express.Router();

// ADD
router.post("/", addGrowth);

// GET BY CHILD (correct path!)
router.get("/by-child/:childId", getGrowthByChild);

// UPDATE
router.put("/:id", updateGrowth);

export default router;
