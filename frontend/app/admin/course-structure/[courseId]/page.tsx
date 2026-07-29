"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";

import {
  Course,
  Module,
  SubModule,
  Resource,
} from "./types";

import ModuleCard from "./ModuleCard";
import AddModuleModal from "./AddModuleModal";
import EditModuleModal from "./EditModuleModal";
import AddSubModuleModal from "./AddSubModuleModal";
import AddResourceModal from "./AddResourceModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import EditResourceModal from "./EditResourceModal";

export default function CourseBuilderPage() {
  const router = useRouter();
  const params = useParams();

  const courseId = params.courseId as string;

const [course, setCourse] = useState<Course | null>(null);
const [loading, setLoading] = useState(true);

/* ---------------- Module ---------------- */

const [showAddModuleModal, setShowAddModuleModal] =
  useState(false);

const [showEditModuleModal, setShowEditModuleModal] =
  useState(false);

const [selectedModule, setSelectedModule] =
  useState<Module | null>(null);

/* ---------------- Sub Module ---------------- */

const [showAddSubModuleModal, setShowAddSubModuleModal] =
  useState(false);

const [
  selectedModuleForSubModule,
  setSelectedModuleForSubModule,
] = useState<Module | null>(null);

/* ---------------- Resource ---------------- */

const [showAddResourceModal, setShowAddResourceModal] =
  useState(false);

const [
  selectedModuleForResource,
  setSelectedModuleForResource,
] = useState<Module | null>(null);

const [
  selectedSubModuleForResource,
  setSelectedSubModuleForResource,
] = useState<SubModule | null>(null);

const [showEditResourceModal, setShowEditResourceModal] =
  useState(false);

const [selectedResource, setSelectedResource] =
  useState<Resource | null>(null);

  const openEditResource = (
  module: Module,
  subModule: SubModule,
  resource: Resource
) => {
  setSelectedModuleForResource(module);
  setSelectedSubModuleForResource(subModule);
  setSelectedResource(resource);
  setShowEditResourceModal(true);
};

const updateResource = async (
  title: string,
  type: Resource["type"],
  url: string,
  description: string
) => {
  if (
    !selectedModuleForResource ||
    !selectedSubModuleForResource ||
    !selectedResource
  )
    return;

  try {
    const response = await fetch(
      `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules/${selectedModuleForResource._id}/submodules/${selectedSubModuleForResource._id}/resources/${selectedResource._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          type,
          url,
          description,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      setCourse(data.course);

      setShowEditResourceModal(false);

      setSelectedResource(null);
      setSelectedModuleForResource(null);
      setSelectedSubModuleForResource(null);
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};

/* ---------------- Delete ---------------- */

const [showDeleteModal, setShowDeleteModal] =
  useState(false);

const [deleteTitle, setDeleteTitle] =
  useState("");

const [deleteItemName, setDeleteItemName] =
  useState("");

const [deleteAction, setDeleteAction] =
  useState<(() => Promise<void>) | null>(null);

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {
      const response = await fetch(
        `https://zelvora-academy-1.onrender.com/api/courses/${courseId}`
      );

      const data = await response.json();

      if (data.success) {
        setCourse(data.course);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const createModule = async (moduleName: string) => {
    try {
      const response = await fetch(
        `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            moduleName,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setCourse(data.course);
        setShowAddModuleModal(false);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  const createSubModule = async (
    subModuleName: string,
    description: string
  ) => {
    if (!selectedModuleForSubModule) return;

    try {
      const response = await fetch(
        `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules/${selectedModuleForSubModule._id}/submodules`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            subModuleName,
            description,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setCourse(data.course);
        setShowAddSubModuleModal(false);
        setSelectedModuleForSubModule(null);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  const openAddSubModule = (module: Module) => {
  setSelectedModuleForSubModule(module);
  setShowAddSubModuleModal(true);
};

const openAddResource = (
  module: Module,
  subModule: SubModule
) => {
  setSelectedModuleForResource(module);
  setSelectedSubModuleForResource(subModule);
  setShowAddResourceModal(true);
};

const createResource = async (
  title: string,
  type: Resource["type"],
  url: string,
  description: string
) => {
  if (
    !selectedModuleForResource ||
    !selectedSubModuleForResource
  )
    return;

  try {
    const response = await fetch(
      `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules/${selectedModuleForResource._id}/submodules/${selectedSubModuleForResource._id}/resources`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          type,
          url,
          description,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      setCourse(data.course);

      setShowAddResourceModal(false);

      setSelectedModuleForResource(null);
      setSelectedSubModuleForResource(null);
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
  };

  const updateModule = async (moduleName: string) => {
    if (!selectedModule) return;

    try {
      const response = await fetch(
        `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules/${selectedModule._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            moduleName,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setCourse(data.course);
        setShowEditModuleModal(false);
        setSelectedModule(null);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  const deleteResource = (
  module: Module,
  subModule: SubModule,
  resource: Resource
) => {
  setDeleteTitle("Delete Resource");
  setDeleteItemName(resource.title);

  setDeleteAction(() => async () => {
    try {
      const response = await fetch(
        `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules/${module._id}/submodules/${subModule._id}/resources/${resource._id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.success) {
        setCourse(data.course);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setShowDeleteModal(false);
    }
  });

  setShowDeleteModal(true);
};
  // ===============================
  // Delete Module
  // ===============================

  const handleDeleteModule = (module: Module) => {
    setDeleteTitle("Delete Module");
    setDeleteItemName(module.moduleName);

    setDeleteAction(() => async () => {
      try {
        const response = await fetch(
          `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules/${module._id}`,
          {
            method: "DELETE",
          }
        );

        const data = await response.json();

        if (data.success) {
          setCourse(data.course);
        } else {
          alert(data.message);
        }
      } catch (error) {
        console.error(error);
        alert("Something went wrong.");
      } finally {
        setShowDeleteModal(false);
      }
    });

    setShowDeleteModal(true);
  };

  // ===============================
  // Delete Sub Module
  // ===============================

  const deleteSubModule = (
    module: Module,
    subModule: SubModule
  ) => {
    setDeleteTitle("Delete Sub Module");
    setDeleteItemName(subModule.subModuleName);

    setDeleteAction(() => async () => {
      try {
        const response = await fetch(
          `https://zelvora-academy-1.onrender.com/api/courses/${courseId}/modules/${module._id}/submodules/${subModule._id}`,
          {
            method: "DELETE",
          }
        );

        const data = await response.json();

        if (data.success) {
          setCourse(data.course);
        } else {
          alert(data.message);
        }
      } catch (error) {
        console.error(error);
        alert("Something went wrong.");
      } finally {
        setShowDeleteModal(false);
      }
    });

    setShowDeleteModal(true);
  };

  const handleEditModule = (module: Module) => {
    setSelectedModule(module);
    setShowEditModuleModal(true);
  };


    if (loading) {
    return (
      <div className="mt-20 text-center text-white">
        Loading Course...
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8">
        <button
          onClick={() => router.push("/admin/course-structure")}
          className="flex items-center gap-2 text-slate-400 hover:text-white"
        >
          <ArrowLeft size={20} />
          Back to Courses
        </button>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              {course?.courseName}
            </h1>

            <p className="mt-2 text-slate-400">
              Manage modules and learning resources.
            </p>
          </div>

          <button
            onClick={() => setShowAddModuleModal(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500"
          >
            <Plus size={18} />
            Add Module
          </button>
        </div>

        {!course?.modules?.length ? (
          <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-500">
            No modules added yet.
          </div>
        ) : (
          <div className="space-y-6">
            {course.modules.map((module) => (
              <ModuleCard
                key={module._id}
                module={module}
                onAddSubModule={openAddSubModule}
                onAddResource={openAddResource}
                onEdit={handleEditModule}
                onDelete={handleDeleteModule}
                onDeleteSubModule={deleteSubModule}
                onEditResource={openEditResource}
                onDeleteResource={deleteResource}
              />
            ))}
          </div>
        )}

        <AddModuleModal
          isOpen={showAddModuleModal}
          onClose={() => setShowAddModuleModal(false)}
          onCreate={createModule}
        />

        <EditModuleModal
          isOpen={showEditModuleModal}
          currentModuleName={selectedModule?.moduleName || ""}
          onClose={() => {
            setShowEditModuleModal(false);
            setSelectedModule(null);
          }}
          onSave={updateModule}
        />

        <AddSubModuleModal
          isOpen={showAddSubModuleModal}
          onClose={() => {
            setShowAddSubModuleModal(false);
            setSelectedModuleForSubModule(null);
          }}
          onCreate={createSubModule}
        />
        <AddResourceModal
          isOpen={showAddResourceModal}
          onClose={() => {
            setShowAddResourceModal(false);
            setSelectedModuleForResource(null);
            setSelectedSubModuleForResource(null);
          }}
          onCreate={createResource}
        />
      </div>
      <EditResourceModal
      isOpen={showEditResourceModal}
      currentResource={selectedResource}
      onClose={() => {
        setShowEditResourceModal(false);
        setSelectedResource(null);
        setSelectedModuleForResource(null);
        setSelectedSubModuleForResource(null);
      }}
      onSave={updateResource}
    />

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        title={deleteTitle}
        itemName={deleteItemName}
        onClose={() => {
          setShowDeleteModal(false);
          setDeleteAction(null);
        }}
        onConfirm={async () => {
          if (deleteAction) {
            await deleteAction();
          }

          setDeleteAction(null);
        }}
      />
    </>
  );
}