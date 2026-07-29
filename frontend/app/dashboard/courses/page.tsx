"use client";

import {
  FileText,
  ClipboardList,
  Award,
  CheckCircle,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Resource {
  _id: string;
  title: string;
  type: string;
  url: string;
  description: string;
}

interface SubModule {
  _id: string;
  subModuleName: string;
  description: string;
  resources: Resource[];
}

interface Module {
  _id: string;
  moduleName: string;
  subModules: SubModule[];
}

interface Course {
  _id: string;
  courseName: string;
  modules: Module[];
}

interface ProgressResponse {
  progress: number;
  completedCount: number;
  totalResources: number;
  courseCompleted: boolean;
  completedResources: {
    resourceId: string;
    completedAt: string;
  }[];
}

export default function CoursesPage() {
  const router = useRouter();

  const [course, setCourse] = useState<Course | null>(null);

  const [studentId, setStudentId] = useState("");

  const [loading, setLoading] = useState(true);

  const [progress, setProgress] =
    useState<ProgressResponse | null>(null);

  const [selectedResource, setSelectedResource] =
    useState<Resource | null>(null);

  const [showDoneModal, setShowDoneModal] =
    useState(false);

  const [showCongratulations, setShowCongratulations] =
    useState(false);

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {
      const storedStudent = localStorage.getItem("student");

      if (!storedStudent) {
        router.push("/login");
        return;
      }

      const student = JSON.parse(storedStudent);

      setStudentId(student._id);

      const res = await fetch(
        `https://zelvora-academy-1.onrender.com/api/student/my-courses/${student._id}`
      );

      const data = await res.json();

      if (data.success) {
        setCourse(data.course);

        await fetchProgress(
          student._id,
          data.course._id
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async (
    student: string,
    courseId: string
  ) => {
    try {
      const res = await fetch(
        `https://zelvora-academy-1.onrender.com/api/student-progress/${student}/${courseId}`
      );

      const data = await res.json();

      if (data.success) {
        setProgress(data);

        if (data.courseCompleted) {
          setShowCongratulations(true);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const isCompleted = (resourceId: string) => {
    if (!progress) return false;

    return progress.completedResources.some(
      (item) => item.resourceId === resourceId
    );
  };

  const completeResource = async () => {
    if (!selectedResource || !course) return;

    try {
      const res = await fetch(
        "https://zelvora-academy-1.onrender.com/api/student-progress/complete",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            studentId,
            courseId: course._id,
            resourceId: selectedResource._id,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        await fetchProgress(
          studentId,
          course._id
        );

        setShowDoneModal(false);

        setSelectedResource(null);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  const totalResources =
    progress?.totalResources ?? 0;

  const completedResources =
    progress?.completedCount ?? 0;

  const percentage =
    progress?.progress ?? 0;
  if (loading) {
    return (
    <div className="flex h-screen items-center justify-center text-white">
      Loading...
    </div>
    );
  }
  if (!course) {
    return (
    <div className="flex h-screen items-center justify-center text-red-500">
      No course assigned.
    </div>
    );
  }
  return (
  <>
    <div className="space-y-8">

      {/* Course Header */}

      <div>
        <h1 className="text-4xl font-bold text-white">
          {course.courseName}
        </h1>

        <p className="mt-2 text-slate-400">
          Access notes, internship tasks and track your progress.
        </p>
      </div>

      {/* Progress */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl font-semibold text-white">
              Course Progress
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {completedResources} of {totalResources} resources completed
            </p>

          </div>

          <span className="text-2xl font-bold text-blue-500">
            {percentage}%
          </span>

        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-800">

          <div
            className="h-3 rounded-full bg-blue-600 transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

      </div>

      {/* Modules */}

      {course.modules.map((module) => (

        <div
          key={module._id}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
        >

          <h2 className="text-2xl font-semibold text-white">
            {module.moduleName}
          </h2>

          <div className="mt-6 space-y-6">

            {module.subModules.map((subModule) => (

              <div key={subModule._id}>

                <h3 className="mb-3 text-lg font-semibold text-blue-400">
                  {subModule.subModuleName}
                </h3>

                {subModule.description && (
                  <p className="mb-4 text-sm text-slate-400">
                    {subModule.description}
                  </p>
                )}

                <div className="space-y-3">

                  {subModule.resources.map((resource) => {

                    const completed = isCompleted(resource._id);

                    return (

                      <div
                        key={resource._id}
                        className="rounded-xl bg-slate-800 p-4"
                      >

                        <div className="flex items-center justify-between">

                          <div className="flex items-center gap-3">

                            <FileText
                              size={20}
                              className="text-blue-500"
                            />

                            <div>

                              <p className="font-medium text-white">
                                {resource.title}
                              </p>

                              <p className="text-sm text-slate-400">
                                {resource.type}
                              </p>

                            </div>

                          </div>

                          <div className="flex items-center gap-3">

                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-lg bg-slate-700 px-4 py-2 text-sm text-white hover:bg-slate-600"
                            >
                              Open
                            </a>

                            {completed ? (

                              <div className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white">

                                <CheckCircle size={18} />

                                Completed

                              </div>

                            ) : (

                              <button
                                onClick={() => {
                                  setSelectedResource(resource);
                                  setShowDoneModal(true);
                                }}
                                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500"
                              >
                                Mark as Done
                              </button>

                            )}

                          </div>

                        </div>

                      </div>

                    );

                  })}

                </div>

              </div>

            ))}

          </div>

        </div>

      ))}
            {/* Internship Task */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center gap-3">

          <ClipboardList className="text-blue-500" />

          <h2 className="text-2xl font-semibold">
            Internship Task
          </h2>

        </div>

        <p className="mt-4 text-slate-300">
          Internship tasks will be available soon.
        </p>

      </div>

      {/* Certificate */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center gap-3">

          <Award className="text-yellow-500" />

          <h2 className="text-2xl font-semibold">
            Certificate
          </h2>

        </div>

        <div className="mt-5">

          {percentage === 100 ? (

            <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-5">

              <p className="font-semibold text-green-400">
                🎉 Course Completed
              </p>

              <p className="mt-2 text-slate-300">
                Your certificate is ready to be unlocked.
              </p>

            </div>

          ) : (

            <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4 text-yellow-400">
              Complete the course to unlock your certificate.
            </div>

          )}

        </div>

      </div>

    </div>

    {/* Mark as Done Modal */}

    {showDoneModal && selectedResource && (

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

        <div className="w-full max-w-md rounded-2xl bg-slate-900 p-6">

          <h2 className="text-2xl font-bold text-white">
            Complete Resource?
          </h2>

          <p className="mt-4 text-slate-300">
            Have you completed
            <span className="font-semibold text-white">
              {" "}
              {selectedResource.title}
            </span>
            ?
          </p>

          <p className="mt-2 text-sm text-slate-500">
            This action will update your course progress.
          </p>

          <div className="mt-8 flex justify-end gap-3">

            <button
              onClick={() => {
                setShowDoneModal(false);
                setSelectedResource(null);
              }}
              className="rounded-xl bg-slate-700 px-5 py-2 text-white hover:bg-slate-600"
            >
              Cancel
            </button>

            <button
              onClick={completeResource}
              className="rounded-xl bg-blue-600 px-5 py-2 text-white hover:bg-blue-500"
            >
              Mark as Done
            </button>

          </div>

        </div>

      </div>

    )}

    {/* Congratulations Popup */}

    {showCongratulations && (

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">

        <div className="w-full max-w-lg rounded-2xl bg-slate-900 p-8">

          <div className="text-center">

            <h2 className="text-3xl font-bold text-green-400">
              🎉 Congratulations!
            </h2>

            <p className="mt-5 text-slate-300">
              You have successfully completed this course.
            </p>

            <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/10 p-5">

              <p className="font-semibold text-blue-400">
                📜 Certificate Unlock
              </p>

              <p className="mt-3 text-slate-300">
                Please contact the Zelvora Academy Admin and share a
                screenshot of this completion screen to verify your
                progress.
              </p>

            </div>

            <button
              onClick={() => setShowCongratulations(false)}
              className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-500"
            >
              Close
            </button>

          </div>

        </div>

      </div>

    )}

  </>
);
}