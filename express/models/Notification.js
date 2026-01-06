import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "Parent", required: true },
    child: { type: mongoose.Schema.Types.ObjectId, ref: "Child" },

    appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },

    type: {
      type: String,
      enum: ["appointment", "milestone", "growth", "vaccination"],
      required: true
    },

    title: { type: String, required: true },
    message: { type: String, required: true },

    isRead: { type: Boolean, default: false },

    dueDate: Date,
    extra: Object
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
