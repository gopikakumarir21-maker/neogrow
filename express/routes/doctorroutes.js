import express from "express";
import { registerDoctor, deleteDoctor, updateDoctor ,getAllDoctors} from "../controllers/doctorcontroller.js";

const router = express.Router();

router.post("/register", registerDoctor);
router.delete("/:id", deleteDoctor);
router.put("/:id", updateDoctor);
router.get("/", getAllDoctors);


export default router;
