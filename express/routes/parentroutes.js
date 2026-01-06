import express from "express";
import { registerParent, editParent, deleteParent,getAllParents,getAllDoctors } from "../controllers/parentcontroller.js";

const router = express.Router();

router.post("/register", registerParent);
router.put("/:id", editParent);
router.delete("/:id", deleteParent);
router.get("/", getAllParents);   // GET ALL PARENTS
router.get("/", getAllDoctors); // GET ALL DOCTORS

export default router;
