import express from "express";
import {
  createNotification,
  getNotificationsByParent,
  markNotificationRead,
  markAllNotificationsRead,
   deleteNotification,           
  clearNotificationsByParent,
  getAllNotifications
} from "../controllers/notificationcontroller.js";

const router = express.Router();

// only controller-based notifications
router.get("/:parentId", getNotificationsByParent);
router.put("/read/:id", markNotificationRead);
router.put("/read-all/:parentId", markAllNotificationsRead);
router.delete('/delete/:id', deleteNotification);
router.delete('/clear/:parentId', clearNotificationsByParent);
router.get("/admin/all", getAllNotifications);  
router.delete("/admin/delete/:id", deleteNotification);


export default router;
