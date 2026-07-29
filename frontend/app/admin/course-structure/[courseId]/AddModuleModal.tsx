"use client";

import { useState } from "react";

interface AddModuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (moduleName: string) => Promise<void>;
}

export default function AddModuleModal({
  isOpen,
  onClose,
  onCreate,
}: AddModuleModalProps) {
  const [moduleName, setModuleName] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleCreate = async () => {
    if (!moduleName.trim()) {
      alert("Please enter a module name.");
      return;
    }

    try {
      setLoading(true);

      await onCreate(moduleName);

      setModuleName("");
      onClose();
    } catch (error) {
      console.error(error);
      alert("Unable to create module.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">

        <h2 className="text-2xl font-bold text-white">
          Add Module
        </h2>

        <p className="mt-2 text-slate-400">
          Create a new learning module.
        </p>

        <div className="mt-6">

          <label className="mb-2 block text-sm text-slate-300">
            Module Name
          </label>

          <input
            type="text"
            value={moduleName}
            onChange={(e) => setModuleName(e.target.value)}
            placeholder="Java Basics"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
          />

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={() => {
              setModuleName("");
              onClose();
            }}
            className="rounded-lg bg-slate-700 px-5 py-2 text-white hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={handleCreate}
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-500 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create"}
          </button>

        </div>

      </div>

    </div>
  );
}