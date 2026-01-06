// express/models/milestone.js
import mongoose from "mongoose";

const milestoneSchema = new mongoose.Schema(
  {
    child: { type: mongoose.Schema.Types.ObjectId, ref: "Child", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },

    ageGroup: { type: String, required: true }, // "0-6 months", "1-2 years", etc.

    physical: { type: String, default: "" },
    cognitive: { type: String, default: "" },
    emotional: { type: String, default: "" },
    speech: { type: String, default: "" },
    social: { type: String, default: "" },

    notesForParents: { type: String, default: "" },

    therapyPlanText: { type: String, default: "" },    // simple text plan
    therapyPlanUrl: { type: String, default: "" }      // if later you upload PDF
  },
  { timestamps: true }
);

const Milestone = mongoose.model("Milestone", milestoneSchema);
export default Milestone;
