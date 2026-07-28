const express = require("express");

const {
  createPasswordResetRequest,
  getAllPasswordResetRequests,
  deletePasswordResetRequest,
} = require("../controllers/passwordResetRequestController");

const router = express.Router();

// Student - Raise Password Reset Request
router.post("/request", createPasswordResetRequest);

// Admin - Get All Requests
router.get("/", getAllPasswordResetRequests);

// Admin - Delete Request
router.delete("/:id", deletePasswordResetRequest);

module.exports = router;