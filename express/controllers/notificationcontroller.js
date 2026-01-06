import Notification from "../models/Notification.js";
import { io } from "../index.js";

// CREATE
export const createNotification = async (data) => {
  const notif = await Notification.create(data);
  io.to(notif.parent.toString()).emit("notification", notif);
  return notif;
};

// GET BY PARENT
export const getNotificationsByParent = async (req, res) => {
  try {
    const id = req.params.parentId;
    const notifs = await Notification.find({ parent: id })
      .sort({ createdAt: -1 });

    res.json({ success: true, notifications: notifs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// MARK ONE READ
export const markNotificationRead = async (req, res) => {
  try {
    const id = req.params.id;
    const updated = await Notification.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );

    res.json({ success: true, notification: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// MARK ALL READ
export const markAllNotificationsRead = async (req, res) => {
  try {
    const parentId = req.params.parentId;
    await Notification.updateMany(
      { parent: parentId },
      { $set: { isRead: true } }
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// delete single notification
export const deleteNotification = async (req, res) => {
  try {
    const id = req.params.id;
    await Notification.findByIdAndDelete(id);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// clear by parent
export const clearNotificationsByParent = async (req, res) => {
  try {
    const parentId = req.params.parentId;
    await Notification.deleteMany({ parent: parentId });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};


// ADMIN – FETCH ALL NOTIFICATIONS
export const getAllNotifications = async (req, res) => {
  try {
    const notifs = await Notification.find()
      .populate("parent", "name email")
      .populate("child", "name")
      .sort({ createdAt: -1 });

    res.json({ success: true, notifications: notifs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
