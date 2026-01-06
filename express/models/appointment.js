import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    child: { type: mongoose.Schema.Types.ObjectId, ref: "Child", required: true },
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "Parent", required: true },

    date: { type: String, required: true },
    time: { type: String, required: true },

    notes: { type: String },

    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);

