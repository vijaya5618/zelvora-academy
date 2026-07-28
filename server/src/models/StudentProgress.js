const mongoose = require("mongoose");

const studentProgressSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    completedResources: [
      {
        resourceId: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
        },

        completedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// One progress document per student per course
studentProgressSchema.index({ student: 1, course: 1 }, { unique: true });

module.exports = mongoose.model("StudentProgress", studentProgressSchema);