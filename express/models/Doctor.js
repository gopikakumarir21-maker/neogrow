import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String, // plain only for form storage (not login)
  phone: String,
  gender: String,
  age: Number,
  hospital: String,
  specialization: String,
  experience: Number,
  license: String,
  address: String,

  loginRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

export default mongoose.model("Doctor", doctorSchema);
