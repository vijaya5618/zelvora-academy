"use client";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="text-center">

        {/* Animated Logo */}
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-5xl font-bold text-white shadow-2xl animate-pulse">
          Z
        </div>

        {/* Brand */}
        <h1 className="text-4xl font-bold text-slate-900">
          Zelvora Academy
        </h1>

        <p className="mt-3 text-slate-500">
          Preparing your experience...
        </p>

        {/* Progress Bar */}
        <div className="mt-10 h-2 w-72 overflow-hidden rounded-full bg-slate-200">
          <div className="loading-bar h-full rounded-full bg-blue-600"></div>
        </div>

      </div>
    </div>
  );
}