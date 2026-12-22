
require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");
const mongoose = require("mongoose");

async function resetAdminPassword() {
  try {
    await connectDB();

    const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD || "";

    if (!email || password.length < 8) {
      throw new Error("Check ADMIN_EMAIL and ADMIN_PASSWORD in .env");
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      throw new Error("Admin account not found.");
    }

    admin.password = await bcrypt.hash(password, 12);
    await admin.save();

    console.log("Admin password updated successfully.");
  } catch (error) {
    console.error("Password update failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

resetAdminPassword();
