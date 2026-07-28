const express = require("express");

const router = express.Router();

const {
  markResourceCompleted,
  getStudentProgress,
  checkResourceCompletion,
} = require("../controllers/studentProgressController");

// Mark a resource as completed
router.post("/complete", markResourceCompleted);

// Get course progress
router.get("/:studentId/:courseId", getStudentProgress);

// Check if a resource is completed
router.get(
  "/check/:studentId/:courseId/:resourceId",
  checkResourceCompletion
);

module.exports = router;