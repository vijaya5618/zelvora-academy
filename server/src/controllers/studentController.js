const Student = require("../models/Student");
const bcrypt = require("bcrypt");
const generateStudentToken = require("../utils/generateStudentToken");

// ========================================
// Student Login
// ========================================
const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required",
      });
    }

    // Find student
    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    // Update last login
    student.lastLogin = new Date();
    await student.save();

    // Generate JWT
    const token = generateStudentToken(student._id);

    return res.status(200).json({
      success: true,
      message: "Student Login Successful",
      token,
      student: {
        id: student._id,
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        assignedCourses: student.assignedCourses,
      },
    });
  } catch (error) {
    console.error("Student Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ========================================
// Get Student Profile
// ========================================
const getStudentProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      student: req.student,
    });
  } catch (error) {
    console.error("Get Student Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ========================================
// Get My Courses
// ========================================
const getMyCourses = async (req, res) => {
  try {
    const student = await Student.findById(req.student._id).populate(
      "assignedCourses"
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      count: student.assignedCourses.length,
      courses: student.assignedCourses,
    });
  } catch (error) {
    console.error("Get My Courses Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  loginStudent,
  getStudentProfile,
  getMyCourses,
};