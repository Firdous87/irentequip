const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  type: { type: String, required: true },
  capacity: { type: String, required: true },
  location: { type: String, required: true },
  hourlyRate: { type: Number, required: true },
  availability: { type: String, enum: ["Available", "Active", "Maintenance"], default: "Available" },
  specifications: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Equipment", equipmentSchema);
