const express = require("express");
const router = express.Router();

const {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

const { protectAdmin } = require("../middleware/authMiddleware");

// ========================================
// Course Routes (Admin Protected)
// ========================================

// Create Course
router.post("/admin/courses", protectAdmin, createCourse);

// Get All Courses
router.get("/admin/courses", protectAdmin, getAllCourses);

// Get Course By ID
router.get("/admin/courses/:id", protectAdmin, getCourseById);

// Update Course
router.put("/admin/courses/:id", protectAdmin, updateCourse);

// Delete Course
router.delete("/admin/courses/:id", protectAdmin, deleteCourse);

module.exports = router;