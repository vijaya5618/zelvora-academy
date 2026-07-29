"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

import api from "@/lib/axios";
import CourseCard from "./CourseCard";
import CreateCourseModal from "./CreateCourseModal";
import DeleteCourseModal from "./DeleteCourseModal";
import { Course } from "./types";

export default function CourseStructurePage() {
  const router = useRouter();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await api.get("/courses");

      if (response.data.success) {
        setCourses(response.data.courses);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const createCourse = async () => {
    if (!selectedProgram) return;

    try {
      const response = await api.post("/courses", {
        courseName: selectedProgram,
      });

      if (response.data.success) {
        await fetchCourses();

        setSelectedProgram("");
        setShowCreateModal(false);

        alert("Course created successfully.");
      } else {
        alert(response.data.message);
      }
    } catch (error: any) {
      console.error(error);
      alert(
        error?.response?.data?.message ||
          "Something went wrong while creating the course."
      );
    }
  };

  const deleteCourse = async () => {
    if (!selectedCourse) return;

    try {
      const response = await api.delete(`/courses/${selectedCourse._id}`);

      if (response.data.success) {
        await fetchCourses();

        setSelectedCourse(null);
        setShowDeleteModal(false);

        alert("Course deleted successfully.");
      } else {
        alert(response.data.message);
      }
    } catch (error: any) {
      console.error(error);
      alert(
        error?.response?.data?.message ||
          "Unable to delete course."
      );
    }
  };

  const handleEdit = (course: Course) => {
    router.push(`/admin/course-structure/${course._id}`);
  };

  const handleDelete = (course: Course) => {
    setSelectedCourse(course);
    setShowDeleteModal(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">
            Course Structure
          </h1>

          <p className="mt-2 text-slate-400">
            Manage all academy courses.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500"
        >
          <Plus size={18} />
          Create Course
        </button>
      </div>

      {loading ? (
        <div className="rounded-xl bg-slate-900 p-6 text-center text-slate-400">
          Loading Courses...
        </div>
      ) : courses.length === 0 ? (
        <div className="rounded-xl bg-slate-900 p-8 text-center text-slate-400">
          No Courses Created
        </div>
      ) : (
        <div className="space-y-5">
          {courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <CreateCourseModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setSelectedProgram("");
        }}
        onCreate={createCourse}
        selectedProgram={selectedProgram}
        setSelectedProgram={setSelectedProgram}
        existingCourses={courses.map((course) => course.courseName)}
      />

      <DeleteCourseModal
        isOpen={showDeleteModal}
        course={selectedCourse}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedCourse(null);
        }}
        onConfirm={deleteCourse}
      />
    </div>
  );
}