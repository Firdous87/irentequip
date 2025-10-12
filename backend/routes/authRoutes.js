import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import SME from "../models/SME.js";
import Vendor from "../models/Vendor.js";
import Equipment from "../models/Equipment.js";
import { authMiddleware } from "../middleware/auth.js";


const router = express.Router();

// ---------------------- REGISTER ----------------------
router.post("/register", async (req, res) => {
  try {
    const { role, name, email, password, companyName, phone, industry, businessRegNumber, operatingRegion, machineTypes } = req.body;

    if (!role || !email || !password || !name)
      return res.status(400).json({ message: "Please fill all required fields" });

    const hashedPassword = await bcrypt.hash(password, 10);

    if (role === "sme") {
      const existing = await SME.findOne({ email });
      if (existing) return res.status(400).json({ message: "SME already registered" });

      const newSME = new SME({
        name,
        email,
        password: hashedPassword,
        companyName,
        phone,
        industry,
      });

      await newSME.save();
      return res.status(201).json({ message: "✅ SME registered successfully" });
    }

    if (role === "vendor") {
      const existing = await Vendor.findOne({ email });
      if (existing) return res.status(400).json({ message: "Vendor already registered" });

      const newVendor = new Vendor({
        name,
        email,
        password: hashedPassword,
        companyName,
        phone,
        businessRegNumber,
        operatingRegion,
        machineTypes,
      });

      await newVendor.save();
      return res.status(201).json({ message: "✅ Vendor registered successfully" });
    }

    res.status(400).json({ message: "Invalid role" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------------- LOGIN ----------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role)
      return res.status(400).json({ message: "Please provide email, password, and role" });

    let user;
    if (role === "sme") user = await SME.findOne({ email });
    else if (role === "vendor") user = await Vendor.findOne({ email });
    else return res.status(400).json({ message: "Invalid role" });

    if (!user) return res.status(404).json({ message: `${role.toUpperCase()} not found` });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user._id, role }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: `${role.toUpperCase()} logged in successfully`,
      token,
      role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/equipment", authMiddleware, async (req, res) => {
  try {
    const vendorId = req.user._id;
    const newEquip = new Equipment({ ...req.body, vendorId });
    await newEquip.save();
    res.status(201).json(newEquip);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all equipment of logged-in vendor
router.get("/equipment", authMiddleware, async (req, res) => {
  try {
    const vendorId = req.user._id;
    const equipments = await Equipment.find({ vendorId });
    res.json(equipments);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;

