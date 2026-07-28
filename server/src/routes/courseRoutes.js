const express = require("express");

const router = express.Router();

const {
  createCourse,
  getCourses,
  deleteCourse,
} = require("../controllers/courseController");

// Create Course
router.post("/courses", createCourse);

// Get All Courses
router.get("/courses", getCourses);

// Delete Course
router.delete("/courses/:id", deleteCourse);

module.exports = router;