const StudentProgress = require("../models/StudentProgress");
const Course = require("../models/Course");

// ===============================
// Mark Resource as Done
// ===============================
exports.markResourceCompleted = async (req, res) => {
  try {
    const { studentId, courseId, resourceId } = req.body;

    if (!studentId || !courseId || !resourceId) {
      return res.status(400).json({
        success: false,
        message: "Student, course and resource are required.",
      });
    }

    let progress = await StudentProgress.findOne({
      student: studentId,
      course: courseId,
    });

    if (!progress) {
      progress = new StudentProgress({
        student: studentId,
        course: courseId,
        completedResources: [],
      });
    }

    const alreadyCompleted = progress.completedResources.some(
      (item) => item.resourceId.toString() === resourceId
    );

    if (alreadyCompleted) {
      return res.status(200).json({
        success: true,
        message: "Resource already completed.",
      });
    }

    progress.completedResources.push({
      resourceId,
    });

    await progress.save();

    return res.status(200).json({
      success: true,
      message: "Resource marked as completed.",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ===============================
// Get Student Progress
// ===============================
exports.getStudentProgress = async (req, res) => {
  try {
    const { studentId, courseId } = req.params;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found.",
      });
    }

    let totalResources = 0;

    course.modules.forEach((module) => {
      module.subModules.forEach((subModule) => {
        totalResources += subModule.resources.length;
      });
    });

    const progress = await StudentProgress.findOne({
      student: studentId,
      course: courseId,
    });

    const completedResources = progress
      ? progress.completedResources
      : [];

    const percentage =
      totalResources === 0
        ? 0
        : Math.round(
            (completedResources.length / totalResources) * 100
          );

    return res.status(200).json({
      success: true,
      totalResources,
      completedResources,
      completedCount: completedResources.length,
      progress: percentage,
      courseCompleted: percentage === 100,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ===============================
// Check Resource Completion
// ===============================
exports.checkResourceCompletion = async (req, res) => {
  try {
    const { studentId, courseId, resourceId } = req.params;

    const progress = await StudentProgress.findOne({
      student: studentId,
      course: courseId,
    });

    if (!progress) {
      return res.status(200).json({
        success: true,
        completed: false,
      });
    }

    const completed = progress.completedResources.some(
      (item) => item.resourceId.toString() === resourceId
    );

    return res.status(200).json({
      success: true,
      completed,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};