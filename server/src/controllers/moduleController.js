const Course = require("../models/Course");

// ===============================
// Add Module
// ===============================
const addModule = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { moduleName } = req.body;

    if (!moduleName) {
      return res.status(400).json({
        success: false,
        message: "Module name is required",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const moduleExists = course.modules.find(
      (module) =>
        module.moduleName.toLowerCase() ===
        moduleName.toLowerCase()
    );

    if (moduleExists) {
      return res.status(400).json({
        success: false,
        message: "Module already exists",
      });
    }

    course.modules.push({
      moduleName,
      subModules: [],
    });

    await course.save();

    return res.status(201).json({
      success: true,
      message: "Module created successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Get Single Course
// ===============================
const getCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Delete Module
// ===============================
const deleteModule = async (req, res) => {
  try {
    const { courseId, moduleId } = req.params;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    course.modules = course.modules.filter(
      (module) => module._id.toString() !== moduleId
    );

    await course.save();

    return res.status(200).json({
      success: true,
      message: "Module deleted successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Edit Module
// ===============================
const editModule = async (req, res) => {
  try {
    const { courseId, moduleId } = req.params;
    const { moduleName } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const module = course.modules.id(moduleId);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    module.moduleName = moduleName;

    await course.save();

    return res.status(200).json({
      success: true,
      message: "Module updated successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Add Sub Module
// ===============================
const addSubModule = async (req, res) => {
  try {
    const { courseId, moduleId } = req.params;
    const { subModuleName, description } = req.body;

    if (!subModuleName) {
      return res.status(400).json({
        success: false,
        message: "Sub module name is required",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const module = course.modules.id(moduleId);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    const subModuleExists = module.subModules.find(
      (subModule) =>
        subModule.subModuleName.toLowerCase() ===
        subModuleName.toLowerCase()
    );

    if (subModuleExists) {
      return res.status(400).json({
        success: false,
        message: "Sub module already exists",
      });
    }

    module.subModules.push({
      subModuleName,
      description: description || "",
      resources: [],
    });

    await course.save();

    return res.status(201).json({
      success: true,
      message: "Sub module created successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Delete Sub Module
// ===============================
const deleteSubModule = async (req, res) => {
  try {
    const { courseId, moduleId, subModuleId } = req.params;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const module = course.modules.id(moduleId);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    module.subModules = module.subModules.filter(
      (subModule) => subModule._id.toString() !== subModuleId
    );

    await course.save();

    return res.status(200).json({
      success: true,
      message: "Sub module deleted successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Add Resource
// ===============================
const addResource = async (req, res) => {
  try {
    const { courseId, moduleId, subModuleId } = req.params;
    const { title, type, url, description } = req.body;

    if (!title || !type || !url) {
      return res.status(400).json({
        success: false,
        message: "Title, type and URL are required",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const module = course.modules.id(moduleId);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    const subModule = module.subModules.id(subModuleId);

    if (!subModule) {
      return res.status(404).json({
        success: false,
        message: "Sub Module not found",
      });
    }

    const resourceExists = subModule.resources.find(
      (resource) =>
        resource.title.toLowerCase() === title.toLowerCase()
    );

    if (resourceExists) {
      return res.status(400).json({
        success: false,
        message: "Resource already exists",
      });
    }

    subModule.resources.push({
      title,
      type,
      url,
      description: description || "",
    });

    await course.save();

    return res.status(201).json({
      success: true,
      message: "Resource added successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Edit Resource
// ===============================
const editResource = async (req, res) => {
  try {
    const {
      courseId,
      moduleId,
      subModuleId,
      resourceId,
    } = req.params;

    const {
      title,
      type,
      url,
      description,
    } = req.body;

    if (!title || !type || !url) {
      return res.status(400).json({
        success: false,
        message: "Title, type and URL are required",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const module = course.modules.id(moduleId);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    const subModule = module.subModules.id(subModuleId);

    if (!subModule) {
      return res.status(404).json({
        success: false,
        message: "Sub Module not found",
      });
    }

    const resource = subModule.resources.id(resourceId);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Resource not found",
      });
    }

    const duplicateResource =
      subModule.resources.find(
        (item) =>
          item._id.toString() !== resourceId &&
          item.title.toLowerCase() ===
            title.toLowerCase()
      );

    if (duplicateResource) {
      return res.status(400).json({
        success: false,
        message: "Resource already exists",
      });
    }

    resource.title = title;
    resource.type = type;
    resource.url = url;
    resource.description = description || "";

    await course.save();

    return res.status(200).json({
      success: true,
      message: "Resource updated successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ===============================
// Delete Resource
// ===============================
const deleteResource = async (req, res) => {
  try {
    const {
      courseId,
      moduleId,
      subModuleId,
      resourceId,
    } = req.params;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const module = course.modules.id(moduleId);

    if (!module) {
      return res.status(404).json({
        success: false,
        message: "Module not found",
      });
    }

    const subModule = module.subModules.id(subModuleId);

    if (!subModule) {
      return res.status(404).json({
        success: false,
        message: "Sub Module not found",
      });
    }

    subModule.resources =
      subModule.resources.filter(
        (resource) =>
          resource._id.toString() !== resourceId
      );

    await course.save();

    return res.status(200).json({
      success: true,
      message: "Resource deleted successfully",
      course,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  addModule,
  addSubModule,
  addResource,
  editResource,
  deleteResource,
  deleteSubModule,
  getCourse,
  deleteModule,
  editModule,
};