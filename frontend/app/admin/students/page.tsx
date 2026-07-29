"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

// ==========================
// Interfaces
// ==========================

interface Course {
  _id: string;
  courseName: string;
}

interface Student {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  course: Course;
  status: string;
  createdAt?: string;
}

// ==========================
// Component
// ==========================

export default function StudentsPage() {

  // ==========================
  // States
  // ==========================

  const [students, setStudents] =
    useState<Student[]>([]);

  const [courses, setCourses] =
    useState<Course[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [searchBy, setSearchBy] =
    useState("fullName");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [sortAscending, setSortAscending] =
    useState(true);

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [showViewModal, setShowViewModal] =
    useState(false);

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedStudent, setSelectedStudent] =
    useState<Student | null>(null);

  const [formData, setFormData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      course: "",
      status: "Active",
    });

  // ==========================
  // Fetch Students
  // ==========================

  const fetchStudents = async () => {

    try {

      setLoading(true);

      const response =
        await axios.get(
          "https://zelvora-academy-1.onrender.com/api/students"
        );

      setStudents(response.data.students);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  // ==========================
  // Fetch Courses
  // ==========================

  const fetchCourses = async () => {

    try {

      const response =
        await axios.get(
          "https://zelvora-academy-1.onrender.com/api/courses"
        );

      setCourses(response.data.courses);

    } catch (error) {

      console.error(error);

    }

  };

  // ==========================
  // Load Data
  // ==========================

  useEffect(() => {

    fetchStudents();
    fetchCourses();

  }, []);

  // ==========================
  // Search + Sort
  // ==========================

  const filteredStudents =
    useMemo(() => {

      let data = [...students];

      if (searchTerm) {

        data = data.filter((student) => {

          switch (searchBy) {

            case "course":

              return student.course?.courseName
                ?.toLowerCase()
                .includes(
                  searchTerm.toLowerCase()
                );

            default:

              return String(
                student[
                  searchBy as keyof Student
                ]
              )
                .toLowerCase()
                .includes(
                  searchTerm.toLowerCase()
                );

          }

        });

      }

      data.sort((a, b) => {

        const first =
          a.course?.courseName || "";

        const second =
          b.course?.courseName || "";

        return sortAscending
          ? first.localeCompare(second)
          : second.localeCompare(first);

      });

      return data;

    }, [
      students,
      searchBy,
      searchTerm,
      sortAscending,
    ]);

  // ==========================
  // Form Change
  // ==========================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement
    >
  ) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  // ==========================
  // Add Student
  // ==========================

  const handleAddStudent =
    async () => {

      try {

        await axios.post(
          "https://zelvora-academy-1.onrender.com/api/students",
          formData
        );

        fetchStudents();

        setShowAddModal(false);

        setFormData({
          fullName: "",
          email: "",
          phone: "",
          password: "",
          course: "",
          status: "Active",
        });

      } catch (error) {

        console.error(error);

        alert("Unable to add student");

      }

    };

  // ==========================
  // View Student
  // ==========================

  const handleViewStudent =
    (student: Student) => {

      setSelectedStudent(student);

      setShowViewModal(true);

    };

  // ==========================
  // Edit Student
  // ==========================

  const handleEditStudent =
    (student: Student) => {

      setSelectedStudent(student);

      setFormData({

        fullName:
          student.fullName,

        email:
          student.email,

        phone:
          student.phone,

        password:
          student.password,

        course:
          student.course._id,

        status:
          student.status,

      });

      setShowEditModal(true);

    };

  // ==========================
  // Update Student
  // ==========================

  const handleUpdateStudent =
    async () => {

      if (!selectedStudent)
        return;

      try {

        await axios.put(
          `https://zelvora-academy-1.onrender.com/api/students/${selectedStudent._id}`,
          formData
        );

        fetchStudents();

        setShowEditModal(false);

        setSelectedStudent(null);

      } catch (error) {

        console.error(error);

      }

    };

  // ==========================
  // Delete Student
  // ==========================

  const handleDeleteStudent =
    async () => {

      if (!selectedStudent)
        return;

      try {

        await axios.delete(
          `https://zelvora-academy-1.onrender.com/api/students/${selectedStudent._id}`
        );

        fetchStudents();

        setShowDeleteModal(false);

        setSelectedStudent(null);

      } catch (error) {

        console.error(error);

      }

    };
    return (

  <div className="space-y-8">

    {/* Header */}

    <div className="flex items-center justify-between">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Students
        </h1>

        <p className="mt-2 text-slate-400">
          Manage all active students.
        </p>

      </div>

      <button
        onClick={() =>
          setShowAddModal(true)
        }
        className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500"
      >
        <Plus size={18} />
        Add Student
      </button>

    </div>

    {/* Search */}

    <div className="flex flex-col gap-4 md:flex-row">

      <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900 px-4 md:w-1/4">

        <select
          value={searchBy}
          onChange={(e) =>
            setSearchBy(e.target.value)
          }
          className="w-full bg-transparent py-4 text-white outline-none"
        >

          <option
            value="fullName"
            className="bg-slate-900"
          >
            Name
          </option>

          <option
            value="email"
            className="bg-slate-900"
          >
            Email
          </option>

          <option
            value="phone"
            className="bg-slate-900"
          >
            Phone
          </option>

          <option
            value="course"
            className="bg-slate-900"
          >
            Course
          </option>

        </select>

      </div>

      <div className="flex flex-1 items-center rounded-xl border border-slate-800 bg-slate-900 px-4">

        <Search
          size={20}
          className="text-slate-400"
        />

        <input
          type="text"
          placeholder="Search Students..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="w-full bg-transparent px-4 py-4 text-white outline-none"
        />

      </div>

    </div>

    {/* Students Table */}

    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

      <table className="w-full">

        <thead className="border-b border-slate-800 bg-slate-950">

          <tr className="text-slate-400">

            <th className="p-5 text-left">
              Name
            </th>

            <th className="text-left">
              Email
            </th>

            <th className="text-left">
              Phone
            </th>

            <th
              onClick={() =>
                setSortAscending(
                  !sortAscending
                )
              }
              className="cursor-pointer text-left"
            >
              Course
              {sortAscending
                ? " ↑"
                : " ↓"}
            </th>

            <th className="text-left">
              Status
            </th>

            <th className="text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {loading ? (

            <tr>

              <td
                colSpan={6}
                className="p-8 text-center text-slate-400"
              >
                Loading Students...
              </td>

            </tr>

          ) : filteredStudents.length === 0 ? (

            <tr>

              <td
                colSpan={6}
                className="p-8 text-center text-slate-400"
              >
                No Students Found
              </td>

            </tr>

          ) : (

            filteredStudents.map(
              (student) => (

                <tr
                  key={student._id}
                  className="border-b border-slate-800 hover:bg-slate-800/40"
                >

                  <td className="p-5 font-medium text-white">
                    {student.fullName}
                  </td>

                  <td className="text-slate-300">
                    {student.email}
                  </td>

                  <td className="text-slate-300">
                    {student.phone}
                  </td>

                  <td className="text-slate-300">
                    {student.course?.courseName}
                  </td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-sm ${
                        student.status ===
                        "Active"
                          ? "bg-green-600/20 text-green-400"
                          : "bg-red-600/20 text-red-400"
                      }`}
                    >
                      {student.status}
                    </span>

                  </td>

                  <td>

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          handleViewStudent(
                            student
                          )
                        }
                        className="rounded-lg bg-blue-600 p-2 hover:bg-blue-500"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() =>
                          handleEditStudent(
                            student
                          )
                        }
                        className="rounded-lg bg-yellow-500 p-2 hover:bg-yellow-400"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => {

                          setSelectedStudent(
                            student
                          );

                          setShowDeleteModal(
                            true
                          );

                        }}
                        className="rounded-lg bg-red-600 p-2 hover:bg-red-500"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              )
            )

          )}

        </tbody>

      </table>

    </div>
    {/* ==========================
    Add Student Modal
========================== */}

{showAddModal && (

  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

    <div className="w-full max-w-2xl rounded-2xl bg-slate-900 p-8">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Add Student
      </h2>

      <div className="grid grid-cols-2 gap-5">

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
        />

        <input
          type="text"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
        />

        {/* Dynamic Course Dropdown */}

        <select
          name="course"
          value={formData.course}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
        >

          <option value="">
            Select Course
          </option>

          {courses.map((course) => (

            <option
              key={course._id}
              value={course._id}
            >
              {course.courseName}
            </option>

          ))}

        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
        >

          <option value="Active">
            Active
          </option>

          <option value="Inactive">
            Inactive
          </option>

        </select>

      </div>

      <div className="mt-8 flex justify-end gap-4">

        <button
          onClick={() =>
            setShowAddModal(false)
          }
          className="rounded-lg bg-slate-700 px-6 py-3 text-white"
        >
          Cancel
        </button>

        <button
          onClick={handleAddStudent}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
        >
          Save Student
        </button>

      </div>

    </div>

  </div>

)}
{/* ==========================
    View Student Modal
========================== */}

{showViewModal &&
selectedStudent && (

<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

  <div className="w-full max-w-xl rounded-2xl bg-slate-900 p-8">

    <h2 className="mb-6 text-2xl font-bold text-white">
      Student Details
    </h2>

    <div className="space-y-4">

      <div>

        <p className="text-sm text-slate-400">
          Full Name
        </p>

        <p className="text-lg text-white">
          {selectedStudent.fullName}
        </p>

      </div>

      <div>

        <p className="text-sm text-slate-400">
          Email
        </p>

        <p className="text-white">
          {selectedStudent.email}
        </p>

      </div>

      <div>

        <p className="text-sm text-slate-400">
          Phone
        </p>

        <p className="text-white">
          {selectedStudent.phone}
        </p>

      </div>

      <div>

        <p className="text-sm text-slate-400">
          Course
        </p>

        <p className="text-white">
          {selectedStudent.course?.courseName}
        </p>

      </div>

      <div>

        <p className="text-sm text-slate-400">
          Status
        </p>

        <span
          className={`rounded-full px-3 py-1 text-sm ${
            selectedStudent.status === "Active"
              ? "bg-green-600/20 text-green-400"
              : "bg-red-600/20 text-red-400"
          }`}
        >
          {selectedStudent.status}
        </span>

      </div>

    </div>

    <div className="mt-8 flex justify-end">

      <button
        onClick={() =>
          setShowViewModal(false)
        }
        className="rounded-lg bg-blue-600 px-6 py-3 text-white"
      >
        Close
      </button>

    </div>

  </div>

</div>

)}

{/* ==========================
    Edit Student Modal
========================== */}

{showEditModal &&
selectedStudent && (

<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

  <div className="w-full max-w-2xl rounded-2xl bg-slate-900 p-8">

    <h2 className="mb-6 text-2xl font-bold text-white">
      Edit Student
    </h2>

    <div className="grid grid-cols-2 gap-5">

      <input
        type="text"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
      />

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
      />

      <input
        type="text"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
      />

      <input
        type="text"
        name="password"
        value={formData.password}
        onChange={handleChange}
        className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none"
      />

      <select
        name="course"
        value={formData.course}
        onChange={handleChange}
        className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
      >

        <option value="">
          Select Course
        </option>

        {courses.map((course) => (

          <option
            key={course._id}
            value={course._id}
          >
            {course.courseName}
          </option>

        ))}

      </select>

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
      >

        <option value="Active">
          Active
        </option>

        <option value="Inactive">
          Inactive
        </option>

      </select>

    </div>

    <div className="mt-8 flex justify-end gap-4">

      <button
        onClick={() => {

          setShowEditModal(false);
          setSelectedStudent(null);

        }}
        className="rounded-lg bg-slate-700 px-6 py-3 text-white"
      >
        Cancel
      </button>

      <button
        onClick={handleUpdateStudent}
        className="rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-black hover:bg-yellow-400"
      >
        Update Student
      </button>

    </div>

  </div>

</div>

)}
{/* ==========================
    Delete Modal
========================== */}

{showDeleteModal &&
selectedStudent && (

  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

    <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8">

      <h2 className="text-2xl font-bold text-white">
        Delete Student
      </h2>

      <p className="mt-4 text-slate-300">
        Are you sure you want to delete{" "}
        <span className="font-semibold text-white">
          {selectedStudent.fullName}
        </span>
        ?
      </p>

      <div className="mt-8 flex justify-end gap-4">

        <button
          onClick={() => {

            setShowDeleteModal(false);
            setSelectedStudent(null);

          }}
          className="rounded-lg bg-slate-700 px-6 py-3 text-white hover:bg-slate-600"
        >
          Cancel
        </button>

        <button
          onClick={handleDeleteStudent}
          className="rounded-lg bg-red-600 px-6 py-3 text-white hover:bg-red-500"
        >
          Delete
        </button>

      </div>

    </div>

  </div>

)}

  </div>

);

}