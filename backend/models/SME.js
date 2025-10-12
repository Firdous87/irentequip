import mongoose from "mongoose";

const smeSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  companyName: String,
  phone: String,
  industry: String,
  password: String,
});

const SME = mongoose.model("SME", smeSchema);
export default SME;
