"use client";

import {
  FolderOpen,
  Plus,
  Pencil,
  Trash2,
  BookOpen,
  FileText,
} from "lucide-react";

import {
  Module,
  SubModule,
  Resource,
} from "./types";

interface ModuleCardProps {
  module: Module;

  onAddSubModule: (
    module: Module
  ) => void;

  onAddResource: (
    module: Module,
    subModule: SubModule
  ) => void;

  onEdit: (
    module: Module
  ) => void;

  onDelete: (
    module: Module
  ) => void;

  onDeleteSubModule: (
    module: Module,
    subModule: SubModule
  ) => void;

  onEditResource: (
    module: Module,
    subModule: SubModule,
    resource: Resource
  ) => void;

  onDeleteResource: (
    module: Module,
    subModule: SubModule,
    resource: Resource
  ) => void;
}

export default function ModuleCard({
  module,
  onAddSubModule,
  onAddResource,
  onEdit,
  onDelete,
  onDeleteSubModule,
  onEditResource,
  onDeleteResource,
}: ModuleCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      {/* Module Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FolderOpen
            size={26}
            className="text-blue-500"
          />

          <h2 className="text-xl font-semibold text-white">
            {module.moduleName}
          </h2>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() =>
              onAddSubModule(module)
            }
            className="rounded-lg bg-green-600 p-2 hover:bg-green-500"
          >
            <Plus size={18} />
          </button>

          <button
            onClick={() =>
              onEdit(module)
            }
            className="rounded-lg bg-blue-600 p-2 hover:bg-blue-500"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() =>
              onDelete(module)
            }
            className="rounded-lg bg-red-600 p-2 hover:bg-red-500"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Sub Modules */}
      <div className="mt-6 space-y-4">
        {module.subModules.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-700 p-5 text-center text-slate-500">
            No Sub Modules Added
          </div>
        ) : (
          module.subModules.map(
            (subModule) => (
              <div
                key={subModule._id}
                className="rounded-xl border border-slate-700 bg-slate-800 p-5"
              >
                {/* Sub Module Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <BookOpen
                      size={20}
                      className="text-green-400"
                    />

                    <div>
                      <h3 className="font-semibold text-white">
                        {
                          subModule.subModuleName
                        }
                      </h3>

                      {subModule.description && (
                        <p className="mt-1 text-sm text-slate-400">
                          {
                            subModule.description
                          }
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      onDeleteSubModule(
                        module,
                        subModule
                      )
                    }
                    className="rounded-lg bg-red-600 p-2 hover:bg-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() =>
                      onAddResource(
                        module,
                        subModule
                      )
                    }
                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-500"
                  >
                    + Resource
                  </button>
                </div>

                {/* Resources */}
                <div className="mt-4">
                  {subModule.resources
                    .length === 0 ? (
                    <div className="rounded-lg border border-dashed border-slate-600 p-4 text-center text-sm text-slate-500">
                      No Resources Added
                    </div>
                  ) : (
                    <div className="space-y-2">
                                            {subModule.resources.map(
                        (resource) => (
                          <div
                            key={resource._id}
                            className="flex items-center justify-between rounded-lg bg-slate-700 p-3"
                          >
                            <div className="flex items-center gap-3">
                              <FileText
                                size={18}
                                className="text-blue-400"
                              />

                              <div>
                                <h4 className="text-white">
                                  {resource.title}
                                </h4>

                                <p className="text-sm text-slate-400">
                                  {resource.type}
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              {/* Edit Resource */}
                              <button
                                onClick={() =>
                                  onEditResource(
                                    module,
                                    subModule,
                                    resource
                                  )
                                }
                                className="rounded-lg bg-blue-600 p-2 hover:bg-blue-500"
                              >
                                <Pencil size={16} />
                              </button>

                              {/* Delete Resource */}
                              <button
                                onClick={() =>
                                  onDeleteResource(
                                    module,
                                    subModule,
                                    resource
                                  )
                                }
                                className="rounded-lg bg-red-600 p-2 hover:bg-red-500"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}