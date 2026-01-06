import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
    },

    password: {
      type: String,
      required: true,
    },

    userType: {
      type: String,
      enum: ["admin", "parent", "doctor"],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
