"use client";

import { BookOpen, Pencil, Trash2 } from "lucide-react";
import { Course } from "./types";

interface CourseCardProps {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (course: Course) => void;
}

export default function CourseCard({
  course,
  onEdit,
  onDelete,
}: CourseCardProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:border-blue-500">

      <div className="flex items-center gap-4">

        <div className="rounded-xl bg-blue-600/20 p-3">

          <BookOpen
            size={24}
            className="text-blue-500"
          />

        </div>

        <div>

          <h2 className="text-2xl font-semibold text-white">
            {course.courseName}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Click Edit to manage modules and resources.
          </p>

        </div>

      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={() => onEdit(course)}
          className="rounded-lg bg-blue-600 p-3 transition hover:bg-blue-500"
        >
          <Pencil size={18} className="text-white" />
        </button>

        <button
          onClick={() => onDelete(course)}
          className="rounded-lg bg-red-600 p-3 transition hover:bg-red-500"
        >
          <Trash2 size={18} className="text-white" />
        </button>

      </div>

    </div>
  );
}