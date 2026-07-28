const express = require("express");

const router = express.Router();

const {
  registerStudent,
  getRegistrations,
  deleteRegistration,
} = require("../controllers/registrationController");

// ================================
// Register Student
// ================================
router.post("/register", registerStudent);

// ================================
// Get All Registrations
// ================================
router.get("/registrations", getRegistrations);

// ================================
// Delete Registration
// ================================
router.delete("/registrations/:id", deleteRegistration);

module.exports = router;