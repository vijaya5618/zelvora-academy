"use client";

import { useEffect, useState } from "react";
import { Resource } from "./types";

interface EditResourceModalProps {
  isOpen: boolean;
  currentResource: Resource | null;
  onClose: () => void;
  onSave: (
    title: string,
    type: Resource["type"],
    url: string,
    description: string
  ) => void;
}

const resourceTypes: Resource["type"][] = [
  "Video",
  "PDF",
  "Link",
  "Assignment",
  "Quiz",
];

export default function EditResourceModal({
  isOpen,
  currentResource,
  onClose,
  onSave,
}: EditResourceModalProps) {
  const [title, setTitle] = useState("");
  const [type, setType] =
    useState<Resource["type"]>("Video");
  const [url, setUrl] = useState("");
  const [description, setDescription] =
    useState("");

  useEffect(() => {
    if (currentResource) {
      setTitle(currentResource.title);
      setType(currentResource.type);
      setUrl(currentResource.url);
      setDescription(
        currentResource.description || ""
      );
    }
  }, [currentResource]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 p-6 shadow-xl">
        <h2 className="mb-6 text-2xl font-bold text-white">
          Edit Resource
        </h2>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Resource Title
            </label>

            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
              placeholder="Enter resource title"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Resource Type
            </label>

            <select
              value={type}
              onChange={(e) =>
                setType(
                  e.target.value as Resource["type"]
                )
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
            >
              {resourceTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              URL
            </label>

            <input
              value={url}
              onChange={(e) =>
                setUrl(e.target.value)
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Description
            </label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
              placeholder="Enter description"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-700 px-5 py-2 text-white hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            onClick={() =>
              onSave(
                title,
                type,
                url,
                description
              )
            }
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-500"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}