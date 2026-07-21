"use client";

import { User, Mail, Phone, Lock } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-white">
          My Profile
        </h1>

        <p className="mt-2 text-slate-400">
          Manage your personal information.
        </p>

      </div>

      {/* Profile Card */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

        <div className="flex items-center gap-6">

          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-4xl font-bold">
            V
          </div>

          <div>

            <h2 className="text-3xl font-bold">
              Vijay Ganesh
            </h2>

            <p className="text-slate-400">
              Python Full Stack Student
            </p>

          </div>

        </div>

      </div>

      {/* Information */}

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex items-center gap-3">

            <User className="text-blue-500" />

            <span className="font-medium">
              Full Name
            </span>

          </div>

          <input
            defaultValue="Vijay Ganesh"
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
          />

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex items-center gap-3">

            <Mail className="text-blue-500" />

            <span className="font-medium">
              Email
            </span>

          </div>

          <input
            defaultValue="vijay@gmail.com"
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
          />

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex items-center gap-3">

            <Phone className="text-blue-500" />

            <span className="font-medium">
              Phone
            </span>

          </div>

          <input
            defaultValue="+91 9876543210"
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
          />

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex items-center gap-3">

            <Lock className="text-blue-500" />

            <span className="font-medium">
              Password
            </span>

          </div>

          <input
            type="password"
            defaultValue="password"
            className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 outline-none focus:border-blue-500"
          />

        </div>

      </div>

      {/* Buttons */}

      <div className="flex gap-4">

        <button className="rounded-xl bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500">
          Update Profile
        </button>

        <button className="rounded-xl border border-slate-700 px-6 py-3 hover:bg-slate-800">
          Change Password
        </button>

      </div>

    </div>
  );
}