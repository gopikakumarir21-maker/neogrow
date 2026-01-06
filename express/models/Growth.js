import mongoose from "mongoose";

const growthSchema = new mongoose.Schema(
  {
    child: { type: mongoose.Schema.Types.ObjectId, ref: "Child", required: true },

    height: { type: Number, required: true },
    weight: { type: Number, required: true },
    bmi: { type: Number, required: true },

    sleepHours: { type: Number, required: true },
    dietType: { type: String, required: true },

    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Growth", growthSchema);
