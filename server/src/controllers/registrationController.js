const Registration = require("../models/Registration");

const registerStudent = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      qualification,
      courseInterested,
    } = req.body;

    // Check required fields
    if (
      !fullName ||
      !email ||
      !phone ||
      !qualification ||
      !courseInterested
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({ email });

    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: "Student already registered",
      });
    }

    // Save registration
    const registration = await Registration.create({
      fullName,
      email,
      phone,
      qualification,
      interestedCourse: courseInterested, // <-- Fixed here
    });

    res.status(201).json({
      success: true,
      message: "Registration submitted successfully",
      registration,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  registerStudent,
};