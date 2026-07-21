require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await Admin.findOne({
      email: "admin@zelvora.com",
    });

    if (existingAdmin) {
      console.log("❌ Admin already exists.");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    await Admin.create({
      fullName: "Super Admin",
      email: "admin@zelvora.com",
      password: hashedPassword,
      role: "super_admin",
    });

    console.log("✅ Admin created successfully.");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();