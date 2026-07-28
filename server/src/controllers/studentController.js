const Student = require("../models/Student");
const Course = require("../models/Course");
// ================================
// Create Student
// ================================
const createStudent = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      password,
      course,
      status,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !password ||
      !course
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Student already exists",
      });
    }
    
    const existingCourse = await Course.findById(course);
    if (!existingCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const student = await Student.create({
      fullName,
      email,
      phone,
      password,
      course,
      status: status || "Active",
    });

    return res.status(201).json({
      success: true,
      message: "Student added successfully",
      student,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================================
// Get All Students
// ================================
const getStudents = async (req, res) => {
  try {
    const students = await Student.find()
    .populate("course")
    .sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: students.length,
      students,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================================
// Get Student By ID
// ================================
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
    .populate("course");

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
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
// ================================
// Update Student
// ================================
const updateStudent = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      password,
      course,
      status,
    } = req.body;

    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    student.fullName = fullName || student.fullName;
    student.email = email || student.email;
    student.phone = phone || student.phone;
    student.password = password || student.password;
    if (course) {
      const existingCourse = await Course.findById(course);
      
      if (!existingCourse) {
        return res.status(404).json({
          success: false,
          message: "Course not found",
        });
      }
      student.course = course;
    }
    student.status = status || student.status;
    await student.save();

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================================
// Delete Student
// ================================
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await Student.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================================
// Student Login
// ================================
const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email })
    .populate("course");

    if (!student) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (student.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      student: {
        _id: student._id,
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        course: student.course,
        status: student.status,
      },
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// ================================
// Update Student Profile
// ================================
const updateStudentProfile = async (req, res) => {
  try {
    const { fullName, email, phone } = req.body;

    const student = await Student.findById(req.params.id)
    .populate("course");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    student.fullName = fullName || student.fullName;
    student.email = email || student.email;
    student.phone = phone || student.phone;

    await student.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      student: {
        _id: student._id,
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        course: student.course,
        status: student.status,
      },
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================================
// Get My Courses
// ================================
const getMyCourses = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
    .populate("course");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      course: student.course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



// ================================
// Get Student Profile
// ================================
const getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
    .populate("course");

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
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getActiveStudentCount = async (req, res) => {
  try {
    const activeStudents = await Student.countDocuments({
      status: "Active",
    });

    res.status(200).json({
      success: true,
      activeStudents,
    });
  } catch (error) {
    console.error("Error fetching active students:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
module.exports = {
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

};