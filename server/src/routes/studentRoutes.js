const express = require("express");
const router = express.Router();

const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  loginStudent,
  getStudentProfile,
  updateStudentProfile,
  getMyCourses,
  getActiveStudentCount,
} = require("../controllers/studentController");

// ========================================
// Admin Student Management
// ========================================

// Create Student
router.post("/students", createStudent);

// Get All Students
router.get("/students", getStudents);

// Get Active Student Count
router.get("/students/active/count", getActiveStudentCount);

// Get Student By ID
router.get("/students/:id", getStudentById);

// Update Student
router.put("/students/:id", updateStudent);

// Delete Student
router.delete("/students/:id", deleteStudent);

// ========================================
// Student Portal
// ========================================

// Login
router.post("/student/login", loginStudent);

// Profile
router.get("/student/profile/:id", getStudentProfile);

// Update Profile
router.put("/student/profile/:id", updateStudentProfile);

// My Courses
router.get("/student/my-courses/:id", getMyCourses);

module.exports = router;