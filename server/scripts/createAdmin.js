require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

async function createAdmin() {
  try {
    await connectDB();
    const name = process.env.ADMIN_NAME || "Portal Admin";
    const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD || "";
    if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env");
    if (password.length < 8) throw new Error("ADMIN_PASSWORD must be at least 8 characters.");

    const existing = await Admin.findOne({ email });
    if (existing) {
      console.log("Admin already exists for", email);
    } else {
      const hashedPassword = await bcrypt.hash(password, 12);
      await Admin.create({ name, email, password: hashedPassword });
      console.log("Admin account created for", email);
    }
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    const mongoose = require("mongoose");
    await mongoose.disconnect().catch(() => {});
  }
}

createAdmin();
