import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  companyName: String,
  phone: String,
  businessRegNumber: String,
  operatingRegion: String,
  machineTypes: [String],
  password: String,
});

const Vendor = mongoose.model("Vendor", vendorSchema);
export default Vendor;
