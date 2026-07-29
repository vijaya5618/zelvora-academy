"use client";

import { useState } from "react";

type ResourceType =
  | "Video"
  | "PDF"
  | "Link"
  | "Assignment"
  | "Quiz";

interface AddResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (
    title: string,
    type: ResourceType,
    url: string,
    description: string
  ) => Promise<void>;
}

const RESOURCE_TYPES: ResourceType[] = [
  "Video",
  "PDF",
  "Link",
  "Assignment",
  "Quiz",
];

export default function AddResourceModal({
  isOpen,
  onClose,
  onCreate,
}: AddResourceModalProps) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ResourceType>("Video");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setTitle("");
    setType("Video");
    setUrl("");
    setDescription("");
  };

  const handleCreate = async () => {
    if (!title.trim()) {
      alert("Please enter resource title.");
      return;
    }

    if (!url.trim()) {
      alert("Please enter resource URL.");
      return;
    }

    try {
      setLoading(true);

      await onCreate(title, type, url, description);

      resetForm();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Unable to add resource.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6">
        <h2 className="text-2xl font-bold text-white">
          Add Learning Resource
        </h2>

        <p className="mt-2 text-slate-400">
          Add a new learning material to this module.
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Resource Title
            </label>

            <input
              type="text"
              placeholder="Java Variables"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Resource Type
            </label>

            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value as ResourceType)
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
            >
              {RESOURCE_TYPES.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Resource URL
            </label>

            <input
              type="text"
              placeholder="https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Description (Optional)
            </label>

            <textarea
              rows={4}
              placeholder="Short description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={() => {
              resetForm();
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
            {loading ? "Adding..." : "Add Resource"}
          </button>
        </div>
      </div>
    </div>
  );
}