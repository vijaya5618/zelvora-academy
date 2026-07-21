"use client";

import { Search, Plus, Eye, Pencil, Trash2 } from "lucide-react";

const students = [
  {
    id: 1,
    name: "Vijay Ganesh",
    email: "vijay@gmail.com",
    phone: "+91 9876543210",
    course: "Python Full Stack",
    status: "Active",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    email: "rahul@gmail.com",
    phone: "+91 9123456789",
    course: "Data Science with AI",
    status: "Active",
  },
  {
    id: 3,
    name: "Sai Teja",
    email: "sai@gmail.com",
    phone: "+91 9988776655",
    course: "Java Full Stack",
    status: "Active",
  },
];

export default function StudentsPage() {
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

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500">
          <Plus size={18} />
          Add Student
        </button>

      </div>

      {/* Search */}

      <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900 px-4">

        <Search size={20} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search student by name, email or phone..."
          className="w-full bg-transparent px-4 py-4 text-white outline-none"
        />

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

        <table className="w-full">

          <thead className="border-b border-slate-800 bg-slate-950">

            <tr className="text-slate-400">

              <th className="p-5 text-left">Name</th>

              <th className="text-left">Email</th>

              <th className="text-left">Phone</th>

              <th className="text-left">Course</th>

              <th className="text-left">Status</th>

              <th className="text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {students.map((student) => (

              <tr
                key={student.id}
                className="border-b border-slate-800 hover:bg-slate-800/50"
              >

                <td className="p-5 font-medium text-white">
                  {student.name}
                </td>

                <td className="text-slate-300">
                  {student.email}
                </td>

                <td className="text-slate-300">
                  {student.phone}
                </td>

                <td className="text-slate-300">
                  {student.course}
                </td>

                <td>

                  <span className="rounded-full bg-green-600/20 px-3 py-1 text-sm text-green-400">
                    {student.status}
                  </span>

                </td>

                <td>

                  <div className="flex justify-center gap-2">

                    <button className="rounded-lg bg-blue-600 p-2 hover:bg-blue-500">
                      <Eye size={18} />
                    </button>

                    <button className="rounded-lg bg-yellow-500 p-2 hover:bg-yellow-400">
                      <Pencil size={18} />
                    </button>

                    <button className="rounded-lg bg-red-600 p-2 hover:bg-red-500">
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}