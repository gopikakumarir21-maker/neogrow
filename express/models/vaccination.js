import mongoose from "mongoose";

const vaccinationSchema = new mongoose.Schema({
  child: { type: mongoose.Schema.Types.ObjectId, ref: "Child", required: true },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: "Parent", required: true },

  vaccineName: { type: String, required: true },
  dueDate: { type: Date, required: true },

  status: { type: String, enum: ["pending", "completed"], default: "pending" },
  notes: { type: String }
}, { timestamps: true });

export default mongoose.model("Vaccination", vaccinationSchema);
