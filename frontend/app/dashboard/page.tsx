"use client";

import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Python Full Stack",
    progress: 65,
  },
  {
    id: 2,
    title: "Data Science with AI",
    progress: 30,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Welcome */}

      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8">

        <h1 className="text-4xl font-bold">
          Welcome Back, Vijay 👋
        </h1>

        <p className="mt-3 text-blue-100">
          Continue your learning journey with Zelvora Academy.
        </p>

      </div>

      {/* Stats */}

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-slate-400">
            Enrolled Courses
          </p>

          <h2 className="mt-3 text-5xl font-bold text-blue-500">
            2
          </h2>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-slate-400">
            Average Progress
          </p>

          <h2 className="mt-3 text-5xl font-bold text-green-500">
            48%
          </h2>

        </div>

      </div>

      {/* Continue Learning */}

      <div>

        <h2 className="mb-5 text-2xl font-bold">
          Continue Learning
        </h2>

        <div className="space-y-5">

          {courses.map((course) => (

            <div
              key={course.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <BookOpen className="text-blue-500" />

                  <div>

                    <h3 className="text-xl font-semibold">
                      {course.title}
                    </h3>

                    <p className="text-slate-400">
                      Progress {course.progress}%
                    </p>

                  </div>

                </div>

                <Link
                  href="/dashboard/courses"
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 hover:bg-blue-500"
                >
                  Continue

                  <ArrowRight size={18} />

                </Link>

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

          ))}

        </div>

      </div>

    </div>
  );
}