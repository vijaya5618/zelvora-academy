const Registration = require("../models/Registration");
const Student = require("../models/Student");
const Course = require("../models/Course");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");

// ========================================
// Get All Student Registrations
// ========================================
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    });
  } catch (error) {
    console.error("Get Registrations Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Approve / Reject Registration
// ========================================
const updateRegistrationStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Approved or Rejected",
      });
    }

    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    registration.status = status;
    registration.remarks = remarks || "";

    await registration.save();

    if (status === "Approved") {
      const existingStudent = await Student.findOne({
        email: registration.email,
      });

      if (!existingStudent) {
        const tempPassword = "Zelvora@123";

        const hashedPassword = await bcrypt.hash(tempPassword, 10);

        await Student.create({
          registration: registration._id,
          fullName: registration.fullName,
          email: registration.email,
          phone: registration.phone,
          password: hashedPassword,
        });

        return res.status(200).json({
          success: true,
          message: "Registration approved and student account created.",
          temporaryPassword: tempPassword,
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: `Registration ${status} successfully`,
      registration,
    });
  } catch (error) {
    console.error("Update Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Assign Course To Student
// ========================================
const assignCourseToStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { courseId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Student ID",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Course ID",
      });
    }

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const alreadyAssigned = student.assignedCourses.some(
      (id) => id.toString() === courseId
    );

    if (alreadyAssigned) {
      return res.status(400).json({
        success: false,
        message: "Course already assigned",
      });
    }

    student.assignedCourses.push(course._id);

    await student.save();

    return res.status(200).json({
      success: true,
      message: "Course assigned successfully",
      student,
    });
  } catch (error) {
    console.error("Assign Course Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Remove Course From Student
// ========================================
const removeCourseFromStudent = async (req, res) => {
  try {
    const { studentId, courseId } = req.params;

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    student.assignedCourses = student.assignedCourses.filter(
      (id) => id.toString() !== courseId
    );

    await student.save();

    return res.status(200).json({
      success: true,
      message: "Course removed successfully",
      student,
    });
  } catch (error) {
    console.error("Remove Course Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Admin Dashboard
// ========================================
const getDashboard = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();

    const totalCourses = await Course.countDocuments();

    const totalRegistrations = await Registration.countDocuments();

    const approvedRegistrations = await Registration.countDocuments({
      status: "Approved",
    });

    const pendingRegistrations = await Registration.countDocuments({
      status: "Pending",
    });

    const rejectedRegistrations = await Registration.countDocuments({
      status: "Rejected",
    });

    return res.status(200).json({
      success: true,
      dashboard: {
        totalStudents,
        totalCourses,
        totalRegistrations,
        approvedRegistrations,
        pendingRegistrations,
        rejectedRegistrations,
      },
    });
  } catch (error) {
    console.error("Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ========================================
// Get All Students
// ========================================
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .select("-password")
      .populate("assignedCourses")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    console.error("Get All Students Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Get Student By ID
// ========================================
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .select("-password")
      .populate("assignedCourses");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    console.error("Get Student By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllRegistrations,
  updateRegistrationStatus,
  assignCourseToStudent,
  removeCourseFromStudent,
  getDashboard,
  getAllStudents,
  getStudentById,
};