const express = require("express");
const router = express.Router();

const {
  loginStudent,
  getStudentProfile,
  getMyCourses,
} = require("../controllers/studentController");

const {
  protectStudent,
} = require("../middleware/studentAuthMiddleware");

// ========================================
// Student Login
// ========================================
router.post("/student/login", loginStudent);

// ========================================
// Student Profile (Protected)
// ========================================
router.get(
  "/student/profile",
  protectStudent,
  getStudentProfile
);

// ========================================
// Get My Courses (Protected)
// ========================================
router.get(
  "/student/my-courses",
  protectStudent,
  getMyCourses
);

module.exports = router;