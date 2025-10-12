import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  companyName: String,
  phone: String,
  industry: String,
  role: { type: String, enum: ["sme", "vendor"] },
  password: String,
});

const User = mongoose.model("User", userSchema);
export default User;
