const express = require("express");
const router = express.Router();

const {
  getAllRegistrations,
  updateRegistrationStatus,
  assignCourseToStudent,
  removeCourseFromStudent,
  getDashboard,
  getAllStudents,
  getStudentById,
} = require("../controllers/adminController");

const { protectAdmin } = require("../middleware/authMiddleware");

// ========================================
// Registration Management
// ========================================

// Get All Student Registrations
router.get(
  "/admin/registrations",
  protectAdmin,
  getAllRegistrations
);

// Approve / Reject Registration
router.patch(
  "/admin/registrations/:id/status",
  protectAdmin,
  updateRegistrationStatus
);

// ========================================
// Dashboard
// ========================================

// Get Admin Dashboard
router.get(
  "/admin/dashboard",
  protectAdmin,
  getDashboard
);

// ========================================
// Student Management
// ========================================

// Get All Students
router.get(
  "/admin/students",
  protectAdmin,
  getAllStudents
);

// Get Student By ID
router.get(
  "/admin/students/:id",
  protectAdmin,
  getStudentById
);

// ========================================
// Course Assignment
// ========================================

// Assign Course to Student
router.post(
  "/admin/students/:studentId/assign-course",
  protectAdmin,
  assignCourseToStudent
);

// Remove Course from Student
router.delete(
  "/admin/students/:studentId/remove-course/:courseId",
  protectAdmin,
  removeCourseFromStudent
);

module.exports = router;