"use client";

import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Course {
  _id: string;
  courseName: string;
}

interface Student {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  course: Course;
  status: string;
}

interface ProgressResponse {
  progress: number;
  completedCount: number;
  totalResources: number;
  courseCompleted: boolean;
}

export default function DashboardPage() {
  const router = useRouter();

  const [student, setStudent] =
    useState<Student | null>(null);

  const [progress, setProgress] =
    useState<ProgressResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const storedStudent =
        localStorage.getItem("student");

      if (!storedStudent) {
        router.push("/login");
        return;
      }

      const studentData: Student =
        JSON.parse(storedStudent);

      setStudent(studentData);

      const res = await fetch(
        `https://zelvora-academy-1.onrender.com/api/student-progress/${studentData._id}/${studentData.course._id}`
      );

      const data = await res.json();

      if (data.success) {
        setProgress(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex h-screen items-center justify-center text-red-500">
        Student not found.
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("student");
    router.push("/login");
  };
  return (
  <div className="space-y-8">

    {/* Welcome */}

    <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8">

      <div>

        <h1 className="text-4xl font-bold">
          Welcome Back, {student.fullName} 👋
        </h1>

        <p className="mt-3 text-blue-100">
          Continue your learning journey with Zelvora Academy.
        </p>

      </div>

      <button
        onClick={handleLogout}
        className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-500"
      >
        Logout
      </button>

    </div>

    {/* My Learning */}

    <div className="grid gap-6 md:grid-cols-2">

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <p className="text-slate-400">
          My Learning
        </p>

        <h2 className="mt-3 text-2xl font-bold text-blue-500">
          {student.course.courseName}
        </h2>

      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <p className="text-slate-400">
          Status
        </p>

        <h2 className="mt-3 text-2xl font-bold text-green-500">
          {student.status}
        </h2>

      </div>

    </div>

    {/* Continue Learning */}

    <div>

      <h2 className="mb-5 text-2xl font-bold">
        Continue Learning
      </h2>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <BookOpen className="text-blue-500" />

            <div>

              <h3 className="text-xl font-semibold">
                {student.course.courseName}
              </h3>

              <p className="text-slate-400">
                Progress {progress?.progress ?? 0}%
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
            className="h-3 rounded-full bg-blue-600 transition-all duration-500"
            style={{
              width: `${progress?.progress ?? 0}%`,
            }}
          />

        </div>

        <div className="mt-4 flex justify-between text-sm text-slate-400">

          <span>
            {progress?.completedCount ?? 0} / {progress?.totalResources ?? 0} Resources Completed
          </span>

          <span className="font-semibold text-blue-400">
            {progress?.progress ?? 0}%
          </span>

        </div>

      </div>

    </div>

  </div>
);
}