"use client";

import { FileText, ClipboardList, Award } from "lucide-react";

const course = {
  title: "Python Full Stack",
  progress: 65,
  modules: [
    {
      title: "Module 1",
      notes: [
        "Introduction.pdf",
        "Variables.pdf",
        "Data Types.pdf",
      ],
    },
    {
      title: "Module 2",
      notes: [
        "Functions.pdf",
        "OOP.pdf",
        "Exception Handling.pdf",
      ],
    },
  ],
  task: "Python CRUD Project",
};

export default function CoursesPage() {
  return (
    <div className="space-y-8">

      {/* Course Header */}

      <div>

        <h1 className="text-4xl font-bold text-white">
          {course.title}
        </h1>

        <p className="mt-2 text-slate-400">
          Access notes, internship task and track your progress.
        </p>

      </div>

      {/* Progress */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center justify-between">

          <h2 className="text-xl font-semibold">
            Course Progress
          </h2>

          <span className="font-bold text-blue-500">
            {course.progress}%
          </span>

        </div>

        <div className="mt-5 h-3 rounded-full bg-slate-800">

          <div
            className="h-3 rounded-full bg-blue-600"
            style={{
              width: `${course.progress}%`,
            }}
          />

        </div>

      </div>

      {/* Modules */}

      {course.modules.map((module, index) => (

        <div
          key={index}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
        >

          <h2 className="text-2xl font-semibold">
            {module.title}
          </h2>

          <div className="mt-5 space-y-3">

            {module.notes.map((note, i) => (

              <div
                key={i}
                className="flex items-center gap-3 rounded-xl bg-slate-800 p-4"
              >

                <FileText
                  size={20}
                  className="text-blue-500"
                />

                <span>
                  {note}
                </span>

              </div>

            ))}

          </div>

        </div>

      ))}

      {/* Internship Task */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center gap-3">

          <ClipboardList
            className="text-blue-500"
          />

          <h2 className="text-2xl font-semibold">
            Internship Task
          </h2>

        </div>

        <p className="mt-4 text-slate-300">
          {course.task}
        </p>

      </div>

      {/* Certificate */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center gap-3">

          <Award
            className="text-yellow-500"
          />

          <h2 className="text-2xl font-semibold">
            Certificate
          </h2>

        </div>

        <div className="mt-5">

          {course.progress === 100 ? (
            <button className="rounded-xl bg-green-600 px-5 py-3 hover:bg-green-500">
              Download Certificate
            </button>
          ) : (
            <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/20 p-4 text-yellow-400">
              Complete the course to unlock your certificate.
            </div>
          )}

        </div>

      </div>

    </div>
  );
}