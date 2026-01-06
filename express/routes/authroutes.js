// routes/authRoutes.js
import express from "express";
import {
  registerUser,
  loginUser,
  getAllUsers,
  logoutUser
} from "../controllers/authcontroller.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/all-users", getAllUsers);
router.post("/logout", logoutUser);

export default router;
