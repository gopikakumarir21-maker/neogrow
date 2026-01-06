import express from "express";
import {
  addChild,
  getChildrenByParent,
  getChildById,
  updateChild,
  deleteChild,
  getAllChildren,
  getChildrenByDoctor
} from "../controllers/childcontroller.js";

const router = express.Router();

// CREATE CHILD
router.post("/", addChild);

// GET CHILDREN BY DOCTOR
router.get("/by-doctor/:doctorId", getChildrenByDoctor);

// GET CHILDREN BY PARENT
router.get("/by-parent/:parentId", getChildrenByParent);

// GET ALL CHILDREN
router.get("/all", getAllChildren);

// GET ONE CHILD
router.get("/:id", getChildById);

// UPDATE
router.put("/:id", updateChild);

// DELETE
router.delete("/:id", deleteChild);

export default router;
