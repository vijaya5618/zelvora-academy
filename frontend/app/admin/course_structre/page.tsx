"use client";

import { Plus, BookOpen, FileText, ClipboardList, Pencil, Trash2 } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Python Full Stack",
    modules: [
      {
        name: "Module 1",
        notes: ["Introduction.pdf", "Variables.pdf"],
      },
      {
        name: "Module 2",
        notes: ["Functions.pdf", "OOP.pdf"],
      },
    ],
    task: "Python CRUD Project",
  },
  {
    id: 2,
    title: "Data Science with AI",
    modules: [
      {
        name: "Module 1",
        notes: ["Python Basics.pdf", "NumPy.pdf"],
      },
      {
        name: "Module 2",
        notes: ["Pandas.pdf", "Matplotlib.pdf"],
      },
    ],
    task: "Sales Prediction Project",
  },
];

export default function CourseStructurePage() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Course Structure
          </h1>

          <p className="mt-2 text-slate-400">
            Manage course modules, notes and internship tasks.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500">
          <Plus size={18} />
          Create Course
        </button>

      </div>

      {/* Course Cards */}

      <div className="space-y-6">

        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >

            {/* Course Header */}

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                <BookOpen className="text-blue-500" />

                <h2 className="text-2xl font-semibold text-white">
                  {course.title}
                </h2>

              </div>

              <div className="flex gap-2">

                <button className="rounded-lg bg-blue-600 p-2 hover:bg-blue-500">
                  <Pencil size={18} />
                </button>

                <button className="rounded-lg bg-red-600 p-2 hover:bg-red-500">
                  <Trash2 size={18} />
                </button>

              </div>

            </div>

            {/* Modules */}

            <div className="mt-6 space-y-5">

              {course.modules.map((module, index) => (

                <div
                  key={index}
                  className="rounded-xl bg-slate-800 p-5"
                >

                  <div className="flex items-center justify-between">

                    <h3 className="font-semibold text-lg text-white">
                      {module.name}
                    </h3>

                    <button className="rounded-lg bg-green-600 px-4 py-2 text-sm hover:bg-green-500">
                      + Upload PDF
                    </button>

                  </div>

                  <div className="mt-4 space-y-3">

                    {module.notes.map((note, i) => (

                      <div
                        key={i}
                        className="flex items-center gap-3 rounded-lg bg-slate-900 p-3"
                      >

                        <FileText
                          size={18}
                          className="text-blue-400"
                        />

                        <span className="text-slate-300">
                          {note}
                        </span>

                      </div>

                    ))}

                  </div>

                </div>

              ))}

            </div>

            {/* Internship Task */}

            <div className="mt-6 rounded-xl border border-blue-600/40 bg-blue-600/10 p-5">

              <div className="flex items-center gap-3">

                <ClipboardList className="text-blue-400" />

                <h3 className="font-semibold text-white">
                  Internship Task
                </h3>

              </div>

              <p className="mt-3 text-slate-300">
                {course.task}
              </p>

              <button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-500">
                Edit Task
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}