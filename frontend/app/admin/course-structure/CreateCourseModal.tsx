"use client";

interface CreateCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: () => void;
  selectedProgram: string;
  setSelectedProgram: (value: string) => void;
  existingCourses: string[];
}

const PROGRAMS = [
  {
    code: "SET",
    name: "Software Engineer Trainee",
  },
  {
    code: "DSAI",
    name: "Data Science & AI",
  },
  {
    code: "WD",
    name: "Web Development",
  },
];

export default function CreateCourseModal({
  isOpen,
  onClose,
  onCreate,
  selectedProgram,
  setSelectedProgram,
  existingCourses,
}: CreateCourseModalProps) {
  if (!isOpen) return null;

  const availablePrograms = PROGRAMS.filter(
    (program) => !existingCourses.includes(program.name)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">

        <h2 className="text-2xl font-bold text-white">
          Create Course
        </h2>

        <p className="mt-2 text-slate-400">
          Select a program to create.
        </p>

        <div className="mt-6">

          <label className="mb-2 block text-sm text-slate-300">
            Program
          </label>

          <select
            value={selectedProgram}
            onChange={(e) => setSelectedProgram(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
          >
            <option value="">
              Select Program
            </option>

            {availablePrograms.map((program) => (
              <option
                key={program.code}
                value={program.name}
              >
                {program.name}
              </option>
            ))}

          </select>

          {availablePrograms.length === 0 && (
            <p className="mt-3 text-sm text-green-400">
              All academy programs have already been created.
            </p>
          )}

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-lg bg-slate-700 px-5 py-2 text-white hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            onClick={onCreate}
            disabled={!selectedProgram}
            className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Create
          </button>

        </div>

      </div>

    </div>
  );
}