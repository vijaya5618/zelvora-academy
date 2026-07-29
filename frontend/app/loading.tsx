export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="text-center">

        {/* Logo */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 text-4xl font-bold text-white shadow-xl animate-pulse">
          Z
        </div>

        <h1 className="text-3xl font-bold text-slate-900">
          Zelvora Academy
        </h1>

        <p className="mt-3 text-slate-500">
          Preparing your learning experience...
        </p>

        {/* Loading Bar */}
        <div className="mx-auto mt-8 h-2 w-72 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-600"></div>
        </div>

      </div>
    </div>
  );
}