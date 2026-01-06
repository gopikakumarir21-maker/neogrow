import cron from "node-cron";
import Vaccination from "../models/vaccination.js";
import { createNotification } from "../controllers/notificationcontroller.js"; // make sure path matches your file

// Helper: get start of day for a Date
const startOfDay = (d) => {
  const x = new Date(d);
  x.setHours(0,0,0,0);
  return x;
};

// Helper: add days
const addDays = (d, days) => {
  const x = new Date(d);
  x.setDate(x.getDate() + days);
  return x;
};

// RUN EVERY DAY AT 08:00
cron.schedule("0 8 * * *", async () => {
  try {
    console.log("⏰ Checking vaccination reminders...");

    const today = new Date();
    const threeDaysFromNowStart = startOfDay(addDays(today, 3));
    const nextDayStart = startOfDay(addDays(threeDaysFromNowStart, 1));

    const vaccines = await Vaccination.find({
      status: "pending",
      dueDate: {
        $gte: threeDaysFromNowStart,
        $lt: nextDayStart
      }
    });

    for (const v of vaccines) {
      await createNotification({
        parent: v.parent,
        child: v.child,
        type: "vaccination",
        title: "Vaccination Reminder",
        message: `Your child's vaccination (${v.vaccineName}) is due in 3 days.`,
        dueDate: v.dueDate
      });
      console.log("🔔 Notification sent for", v.vaccineName, "-> parent:", v.parent);
    }

  } catch (err) {
    console.error("Error in vaccination reminder cron:", err);
  }
}, {
  scheduled: true,
  timezone: "Asia/Kolkata" // optional — set your timezone
});
