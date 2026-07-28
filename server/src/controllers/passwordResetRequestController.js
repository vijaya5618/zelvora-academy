const PasswordResetRequest = require("../models/PasswordResetRequest");
const Student = require("../models/Student");

/**
 * Student raises password reset request
 */
const createPasswordResetRequest = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required.",
      });
    }

    // Check whether student exists
    const student = await Student.findOne({
      email: email.toLowerCase(),
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "No student found with this email.",
      });
    }

    // Check if request already exists
    const existingRequest = await PasswordResetRequest.findOne({
      email: email.toLowerCase(),
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message:
          "A password reset request is already pending for this email.",
      });
    }

    const request = await PasswordResetRequest.create({
      email: email.toLowerCase(),
    });

    return res.status(201).json({
      success: true,
      message: "Password reset request submitted successfully.",
      request,
    });
  } catch (error) {
    console.error("Create Password Reset Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/**
 * Admin - Get all password reset requests
 */
const getAllPasswordResetRequests = async (req, res) => {
  try {
    const requests = await PasswordResetRequest.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    console.error("Get Password Reset Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/**
 * Admin - Delete completed request
 */
const deletePasswordResetRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await PasswordResetRequest.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found.",
      });
    }

    await PasswordResetRequest.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Password reset request deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Password Reset Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createPasswordResetRequest,
  getAllPasswordResetRequests,
  deletePasswordResetRequest,
};