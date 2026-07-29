"use client";

import { useEffect, useState } from "react";
import { User, Mail, Phone, BookOpen, BadgeCheck } from "lucide-react";

interface Course {
  _id: string;
  courseName: string;
}

interface Student {
  fullName: string;
  email: string;
  phone: string;
  course: Course;
  status: string;
}

export default function ProfilePage() {
  const [student, setStudent] = useState<Student>({
    fullName: "",
    email: "",
    phone: "",
    course: {
      _id: "",
      courseName: "",
    },
    status: "",
  });

  useEffect(() => {
    const storedStudent = localStorage.getItem("student");

    if (storedStudent) {
      setStudent(JSON.parse(storedStudent));
    }
  }, []);

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          My Profile
        </h1>

        <p className="mt-2 text-slate-400">
          View your profile information.
        </p>
      </div>

      {/* Profile Card */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

        <div className="flex items-center gap-6">

          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-4xl font-bold uppercase">
            {student.fullName?.charAt(0) || "S"}
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              {student.fullName}
            </h2>

            <p className="text-slate-400">
              {student.course?.courseName}
            </p>
          </div>

        </div>

      </div>

      {/* Information */}

      <div className="grid gap-6 md:grid-cols-2">

        {/* Full Name */}

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center gap-3">
            <User className="text-blue-500" />
            <span className="font-medium">Full Name</span>
          </div>

          <input
            value={student.fullName}
            readOnly
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-slate-300"
          />
        </div>

        {/* Email */}

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center gap-3">
            <Mail className="text-blue-500" />
            <span className="font-medium">Email</span>
          </div>

          <input
            value={student.email}
            readOnly
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-slate-300"
          />
        </div>

        {/* Phone */}

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center gap-3">
            <Phone className="text-blue-500" />
            <span className="font-medium">Phone</span>
          </div>

          <input
            value={student.phone}
            readOnly
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-slate-300"
          />
        </div>

        {/* Course */}

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex items-center gap-3">
            <BookOpen className="text-blue-500" />
            <span className="font-medium">Course</span>
          </div>

          <input
            value={student.course?.courseName || ""}
            readOnly
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-slate-300"
          />
        </div>

        {/* Status */}

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 md:col-span-2">
          <div className="flex items-center gap-3">
            <BadgeCheck className="text-green-500" />
            <span className="font-medium">Account Status</span>
          </div>

          <input
            value={student.status}
            readOnly
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-medium text-green-400"
          />
        </div>

      </div>

      {/* Note */}

      <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-5">

        <h3 className="font-semibold text-yellow-400">
          Note
        </h3>

        <p className="mt-2 text-sm text-slate-300">
          Profile information cannot be updated by students.
          If you need to make any changes, please contact your
          <span className="font-semibold text-white">
            {" "}Local Manager
          </span>.
        </p>

      </div>

    </div>
  );
}