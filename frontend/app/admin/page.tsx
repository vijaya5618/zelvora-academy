"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";

interface Registration {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  qualification: string;
  interestedCourse: string;
  status: "Pending" | "Approved" | "Rejected";
  remarks: string;
  createdAt: string;
}

interface PasswordResetRequest {
  _id: string;
  email: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeStudents, setActiveStudents] = useState(0);

  const [selectedRegistration, setSelectedRegistration] =
    useState<Registration | null>(null);

  const [showModal, setShowModal] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [deleting, setDeleting] = useState(false);

  const [passwordRequests, setPasswordRequests] = useState<PasswordResetRequest[]>([]);
  const [loadingPasswordRequests, setLoadingPasswordRequests] = useState(true);
  const [selectedPasswordRequest, setSelectedPasswordRequest] = useState<PasswordResetRequest | null>(null);
  const [showPasswordDeleteModal, setShowPasswordDeleteModal] = useState(false);
  const [deletingPasswordRequest, setDeletingPasswordRequest] = useState(false);

  const fetchRegistrations = async () => {
    try {
      const response = await api.get("/registrations");

      setRegistrations(response.data.registrations);
    } catch (error) {
      console.error("Error fetching registrations:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchActiveStudents = async () => {
    try {
      const response = await api.get("/students/active/count");

      if (response.data.success) {
        setActiveStudents(response.data.activeStudents);
      }
    } catch (error) {
      console.error("Error fetching active students:", error);
    }
  };

  const fetchPasswordRequests = async () => {
    try {
      setLoadingPasswordRequests(true);
      const response = await api.get("/password-reset");

      setPasswordRequests(response.data.requests);
    } catch (error) {
      console.error("Error fetching password reset requests:", error);
    } finally {
      setLoadingPasswordRequests(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
    fetchActiveStudents();
    fetchPasswordRequests();
  }, []);

  const openModal = (registration: Registration) => {
    setSelectedRegistration(registration);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedRegistration(null);
    setShowModal(false);
  };

  const handleDelete = async () => {
    if (!selectedRegistration) return;

    try {
      setDeleting(true);

      await api.delete(`/registrations/${selectedRegistration._id}`);

      await fetchRegistrations();

      setShowDeleteModal(false);

      closeModal();

      alert("Registration deleted successfully");
    } catch (error) {
      console.error(error);

      alert("Failed to delete registration");
    } finally {
      setDeleting(false);
    }
  };

  const handlePasswordRequestDelete = async () => {
    if (!selectedPasswordRequest) return;

    try {
      setDeletingPasswordRequest(true);

      await api.delete(`/password-reset/${selectedPasswordRequest._id}`);

      await fetchPasswordRequests();

      setShowPasswordDeleteModal(false);

      setSelectedPasswordRequest(null);

      alert("Password reset request deleted successfully");
    } catch (error) {
      console.error("Error deleting password reset request:", error);

      alert("Failed to delete password reset request");
    } finally {
      setDeletingPasswordRequest(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-500/20 text-green-400";

      case "Rejected":
        return "bg-red-500/20 text-red-400";

      default:
        return "bg-yellow-500/20 text-yellow-400";
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          Welcome Back 👋
        </h1>

        <p className="mt-2 text-slate-400">
          Manage registrations, students and course structures.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-slate-400">
            New Registrations
          </h3>

          <p className="mt-3 text-5xl font-bold text-blue-500">
            {loading ? "..." : registrations.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-slate-400">
            Active Students
          </h3>

          <p className="mt-3 text-5xl font-bold text-green-500">
            {loading ? "..." : activeStudents}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-slate-400">
            Course Structures
          </h3>

          <p className="mt-3 text-5xl font-bold text-yellow-500">
            7
          </p>
        </div>
      </div>

      {/* Recent Registrations */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900">
        <div className="border-b border-slate-800 p-5">
          <h2 className="text-xl font-semibold">
            Recent Registrations
          </h2>
        </div>

        <div className="divide-y divide-slate-800">
          {loading ? (
            <div className="p-5 text-slate-400">
              Loading registrations...
            </div>
          ) : registrations.length === 0 ? (
            <div className="p-5 text-slate-400">
              No registrations found.
            </div>
          ) : (
            registrations.slice(0, 5).map((student) => (
              <div
                key={student._id}
                className="flex items-center justify-between p-5"
              >
                <div>
                  <p className="font-medium text-white">
                    {student.fullName}
                  </p>

                  <p className="text-sm text-slate-400">
                    Interested in {student.interestedCourse}
                  </p>
                </div>

                <button
                  onClick={() => openModal(student)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-500"
                >
                  View
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Password Reset Requests */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900">
        <div className="border-b border-slate-800 p-5">
          <h2 className="text-xl font-semibold text-white">
            Password Reset Requests
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Students requesting manual password reset.
          </p>
        </div>

        <div className="overflow-x-auto">
          {loadingPasswordRequests ? (
            <div className="p-5 text-slate-400">
              Loading password reset requests...
            </div>
          ) : passwordRequests.length === 0 ? (
            <div className="p-5 text-slate-400">
              No password reset requests found.
            </div>
          ) : (
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-slate-800/50 text-xs uppercase text-slate-300">
                <tr>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Requested On</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {passwordRequests.map((request) => (
                  <tr key={request._id} className="hover:bg-slate-800/30">
                    <td className="px-5 py-4 font-medium text-white break-all">
                      {request.email}
                    </td>
                    <td className="px-5 py-4">
                      {formatDate(request.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedPasswordRequest(request);
                          setShowPasswordDeleteModal(true);
                        }}
                        className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* View Registration Modal */}
      {showModal && selectedRegistration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
            {/* Header */}
            <div className="border-b border-slate-800 px-6 py-5">
              <h2 className="text-2xl font-bold text-white">
                Registration Details
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                View complete registration information.
              </p>
            </div>

            {/* Body */}
            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div>
                <p className="text-sm text-slate-400">Full Name</p>
                <p className="mt-1 font-semibold text-white">
                  {selectedRegistration.fullName}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="mt-1 break-all font-semibold text-white">
                  {selectedRegistration.email}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Phone</p>
                <p className="mt-1 font-semibold text-white">
                  {selectedRegistration.phone}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Qualification</p>
                <p className="mt-1 font-semibold text-white">
                  {selectedRegistration.qualification}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Interested Course
                </p>
                <p className="mt-1 font-semibold text-white">
                  {selectedRegistration.interestedCourse}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Status</p>

                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                    selectedRegistration.status
                  )}`}
                >
                  {selectedRegistration.status}
                </span>
              </div>

              <div className="md:col-span-2">
                <p className="text-sm text-slate-400">
                  Remarks
                </p>

                <div className="mt-2 rounded-lg border border-slate-700 bg-slate-800 p-3 text-white">
                  {selectedRegistration.remarks || "-"}
                </div>
              </div>

              <div className="md:col-span-2">
                <p className="text-sm text-slate-400">
                  Registered On
                </p>

                <p className="mt-1 font-semibold text-white">
                  {formatDate(selectedRegistration.createdAt)}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t border-slate-800 px-6 py-5">
              <button
                onClick={closeModal}
                className="rounded-lg border border-slate-700 px-5 py-2 text-white transition hover:bg-slate-800"
              >
                Close
              </button>

              <button
                onClick={() => setShowDeleteModal(true)}
                className="rounded-lg bg-red-600 px-5 py-2 text-white transition hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Registration Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-bold text-white">
              Delete Registration
            </h2>

            <p className="mt-3 text-slate-400">
              Are you sure you want to delete this registration?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="rounded-lg border border-slate-700 px-5 py-2 text-white hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-500 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Password Reset Request Delete Confirmation Modal */}
      {showPasswordDeleteModal && selectedPasswordRequest && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-bold text-white">
              Delete Password Reset Request
            </h2>

            <p className="mt-3 text-slate-400">
              Are you sure you want to delete the password reset request for{" "}
              <span className="font-semibold text-white break-all">
                {selectedPasswordRequest.email}
              </span>
              ?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowPasswordDeleteModal(false);
                  setSelectedPasswordRequest(null);
                }}
                className="rounded-lg border border-slate-700 px-5 py-2 text-white hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                onClick={handlePasswordRequestDelete}
                disabled={deletingPasswordRequest}
                className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-500 disabled:opacity-50"
              >
                {deletingPasswordRequest ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}