const express = require("express");

const router = express.Router();

const {
  addModule,
  addSubModule,
  addResource,
  editResource,
  deleteResource,
  deleteSubModule,
  getCourse,
  editModule,
  deleteModule,
} = require("../controllers/moduleController");

// ===============================
// Get Single Course
// ===============================
router.get("/courses/:courseId", getCourse);

// ===============================
// Add Module
// ===============================
router.post(
  "/courses/:courseId/modules",
  addModule
);

// ===============================
// Add Sub Module
// ===============================
router.post(
  "/courses/:courseId/modules/:moduleId/submodules",
  addSubModule
);

// ===============================
// Add Resource
// ===============================
router.post(
  "/courses/:courseId/modules/:moduleId/submodules/:subModuleId/resources",
  addResource
);

// ===============================
// Edit Resource
// ===============================
router.put(
  "/courses/:courseId/modules/:moduleId/submodules/:subModuleId/resources/:resourceId",
  editResource
);

// ===============================
// Edit Module
// ===============================
router.put(
  "/courses/:courseId/modules/:moduleId",
  editModule
);

// ===============================
// Delete Module
// ===============================
router.delete(
  "/courses/:courseId/modules/:moduleId",
  deleteModule
);

// ===============================
// Delete Sub Module
// ===============================
router.delete(
  "/courses/:courseId/modules/:moduleId/submodules/:subModuleId",
  deleteSubModule
);

// ===============================
// Delete Resource
// ===============================
router.delete(
  "/courses/:courseId/modules/:moduleId/submodules/:subModuleId/resources/:resourceId",
  deleteResource
);

module.exports = router;