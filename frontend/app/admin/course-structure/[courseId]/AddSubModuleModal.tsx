"use client";

import { useState } from "react";

interface AddSubModuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (
    subModuleName: string,
    description: string
  ) => Promise<void>;
}

export default function AddSubModuleModal({
  isOpen,
  onClose,
  onCreate,
}: AddSubModuleModalProps) {
  const [subModuleName, setSubModuleName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleCreate = async () => {
    if (!subModuleName.trim()) {
      alert("Please enter a submodule name.");
      return;
    }

    try {
      setLoading(true);

      await onCreate(subModuleName, description);

      setSubModuleName("");
      setDescription("");

      onClose();
    } catch (error) {
      console.error(error);
      alert("Unable to create submodule.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6">

        <h2 className="text-2xl font-bold text-white">
          Add Sub Module
        </h2>

        <p className="mt-2 text-slate-400">
          Create a lesson inside this module.
        </p>

        <div className="mt-6">
          <label className="mb-2 block text-sm text-slate-300">
            Sub Module Name
          </label>

          <input
            type="text"
            value={subModuleName}
            onChange={(e) => setSubModuleName(e.target.value)}
            placeholder="Variables"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
          />
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm text-slate-300">
            Description
          </label>

          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Briefly describe this lesson..."
            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={() => {
              setSubModuleName("");
              setDescription("");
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