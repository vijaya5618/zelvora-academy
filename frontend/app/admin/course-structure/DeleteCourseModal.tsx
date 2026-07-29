"use client";

import { Course } from "./types";

interface DeleteCourseModalProps {
  isOpen: boolean;
  course: Course | null;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteCourseModal({
  isOpen,
  course,
  onClose,
  onConfirm,
}: DeleteCourseModalProps) {
  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">

        <h2 className="text-2xl font-bold text-red-500">
          Delete Course
        </h2>

        <p className="mt-6 text-slate-300">
          Are you sure you want to delete
        </p>

        <h3 className="mt-2 text-xl font-semibold text-white">
          {course.courseName}
        </h3>

        <p className="mt-4 text-sm text-slate-500">
          This action cannot be undone.
        </p>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-lg bg-slate-700 px-5 py-2 text-white hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-500"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}