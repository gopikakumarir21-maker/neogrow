import cron from "node-cron";
import Vaccination from "./models/vaccination.js";
import { createNotification } from "./controllers/notificationcontroller.js";
import Child from "./models/child.js";


// 🇮🇳 Use Asia/Kolkata time zone if you want
const TZ = "Asia/Kolkata";

// helper to add days
const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const startSchedulers = () => {

  // 1️⃣ Every morning 8:00 AM → 24 hrs before dueDate reminder
  cron.schedule("0 8 * * *", async () => {
    try {
      console.log("⏰ Running 24h-before vaccination reminder job");

      const now = new Date();

      // tomorrow range [00:00, 23:59]
      const tomorrowStart = addDays(now, 1);
      tomorrowStart.setHours(0, 0, 0, 0);

      const tomorrowEnd = new Date(tomorrowStart);
      tomorrowEnd.setHours(23, 59, 59, 999);

      const list = await Vaccination.find({
        status: "pending",
        dueDate: { $gte: tomorrowStart, $lte: tomorrowEnd }
      }).populate("child parent");

      for (const v of list) {
        const childName = v.child?.name || "your child";

        await createNotification({
          parent: v.parent._id,
          child: v.child._id,
          type: "vaccination",
          title: "Vaccination due tomorrow",
          message: `${v.vaccineName} is due for ${childName} on ${v.dueDate.toDateString()}.`,
          dueDate: v.dueDate,
          extra: { reason: "24h-before", vaccineId: v._id }
        });
      }
    } catch (e) {
      console.error("24h vaccination job error:", e.message);
    }
  }, { timezone: TZ });


  // 2️⃣ Every morning 8:05 AM → simple daily upcoming summary (next 7 days)
  cron.schedule("5 8 * * *", async () => {
    try {
      console.log("⏰ Running daily vaccination summary job");

      const now = new Date();
      const start = new Date();
      start.setHours(0, 0, 0, 0);

      const end = addDays(now, 7);

      const list = await Vaccination.find({
        status: "pending",
        dueDate: { $gte: start, $lte: end }
      }).populate("child parent");

      const grouped = new Map();

      for (const v of list) {
        const pId = v.parent._id.toString();
        if (!grouped.has(pId)) grouped.set(pId, []);
        grouped.get(pId).push(v);
      }

      for (const [parentId, items] of grouped.entries()) {
        const total = items.length;
        if (!total) continue;

        const first = items[0];
        const childName = first.child?.name || "your child";

        await createNotification({
          parent: parentId,
          child: first.child._id,
          type: "vaccination",
          title: "Upcoming vaccinations",
          message: `You have ${total} vaccination(s) scheduled in the next 7 days for your children. First: ${first.vaccineName} for ${childName}.`,
          dueDate: end,
          extra: { reason: "daily-summary" }
        });
      }

    } catch (e) {
      console.error("Daily summary job error:", e.message);
    }
  }, { timezone: TZ });


  // 3️⃣ Weekly health summary – every Monday 9:00 AM
  cron.schedule("0 9 * * MON", async () => {
    try {
      console.log("⏰ Running weekly vaccination summary job");

      const now = new Date();
      const weekAgo = addDays(now, -7);

      const list = await Vaccination.find({
        createdAt: { $gte: weekAgo, $lte: now }
      }).populate("parent");

      const grouped = new Map();

      for (const v of list) {
        const pId = v.parent._id.toString();
        if (!grouped.has(pId)) grouped.set(pId, []);
        grouped.get(pId).push(v);
      }

      for (const [parentId, items] of grouped.entries()) {
        const completed = items.filter(v => v.status === "completed").length;
        const pending = items.filter(v => v.status === "pending").length;

        await createNotification({
          parent: parentId,
          child: undefined,
          type: "vaccination",
          title: "Weekly health summary",
          message: `This week: ${completed} vaccination(s) completed, ${pending} still pending. Keep following your schedule!`,
          dueDate: now,
          extra: { reason: "weekly-summary" }
        });
      }

    } catch (e) {
      console.error("Weekly summary job error:", e.message);
    }
  }, { timezone: TZ });

};
