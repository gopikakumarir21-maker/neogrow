import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import { startSchedulers } from "./scheduler.js";
import "./cron/vaccinationReminder.js";


// ROUTES
import authRoutes from "./routes/authroutes.js";
import parentRoutes from "./routes/parentroutes.js";
import doctorRoutes from "./routes/doctorroutes.js";
import childRoutes from "./routes/childroutes.js";
import milestoneRoutes from "./routes/milestoneRoutes.js";
import growthRoutes from "./routes/growthRoutes.js";
import appointmentRoutes from "./routes/appointmentroutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import vaccinationRoutes from "./routes/vaccinationRoutes.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

export const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST", "PUT", "DELETE"] }
});

// SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("⚡ Client connected:", socket.id);

  socket.on("registerParent", (parentId) => {
    console.log("📌 Parent joined room:", parentId);
    socket.join(parentId);
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

// MIDDLEWARE
app.use(cors());
app.use(express.json());

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));


// MONGO CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/parent", parentRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/child", childRoutes);
app.use("/api/milestone", milestoneRoutes);
app.use("/api/growth", growthRoutes);
app.use("/api/appointment", appointmentRoutes);
app.use("/api/notification", notificationRoutes);
app.use("/api/vaccination", vaccinationRoutes);

startSchedulers();

// START SERVER
const PORT = process.env.PORT || 3007;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
