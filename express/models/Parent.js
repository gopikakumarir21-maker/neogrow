import mongoose from "mongoose";

const parentSchema = new mongoose.Schema({
  name: String,
  email: String,
  contact: String,
  address: String,

  loginRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  parentUserId: String, // previously patientUserId
  password: String      // plain password for parent login
});

export default mongoose.model("Parent", parentSchema);
