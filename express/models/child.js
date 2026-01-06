import mongoose from "mongoose";

const childSchema = new mongoose.Schema(
  {
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "Parent", required: true },

    name: { type: String, required: true },
    gender: { type: String },
    dob: { type: Date },
    bloodGroup: { type: String },

    medicalHistory: { type: String },
    allergies: { type: String },
    chronicConditions: { type: String }
    
  },
  { timestamps: true }
);

export default mongoose.model("Child", childSchema);
