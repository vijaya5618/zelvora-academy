"use client";

import { useEffect, useState } from "react";

interface EditModuleModalProps {
  isOpen: boolean;
  currentModuleName: string;
  onClose: () => void;
  onSave: (moduleName: string) => void;
}

export default function EditModuleModal({
  isOpen,
  currentModuleName,
  onClose,
  onSave,
}: EditModuleModalProps) {
  const [moduleName, setModuleName] = useState("");

  useEffect(() => {
    setModuleName(currentModuleName);
  }, [currentModuleName]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="w-full max-w-md rounded-2xl bg-slate-900 p-6 shadow-2xl">

        <h2 className="text-2xl font-bold text-white">
          Edit Module
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Update the module name.
        </p>

        <div className="mt-6">

          <label className="mb-2 block text-sm font-medium text-slate-300">
            Module Name
          </label>

          <input
            type="text"
            value={moduleName}
            onChange={(e) => setModuleName(e.target.value)}
            placeholder="Enter module name"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
          />

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-700 px-5 py-2 text-slate-300 hover:bg-slate-800"
          >
            Cancel
          </button>

          <button
            onClick={() => onSave(moduleName)}
            className="rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-500"
          >
            Save
          </button>

        </div>

      </div>

    </div>
  );
}