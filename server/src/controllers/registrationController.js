const Registration = require("../models/Registration");

// ================================
// Register Student
// ================================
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
      interestedCourse: courseInterested,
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

// ================================
// Get All Registrations
// ================================
const getRegistrations = async (req, res) => {
  try {

    const registrations = await Registration.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================================
// Delete Registration
// ================================
const deleteRegistration = async (req, res) => {
  try {
    console.log("ID Received:", req.params.id);

    const registration = await Registration.findById(req.params.id);

    console.log("Found Registration:", registration);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    await Registration.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Registration deleted successfully",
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
  getRegistrations,
  deleteRegistration,
};