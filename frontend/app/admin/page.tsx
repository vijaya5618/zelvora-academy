export default function DashboardPage() {
  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Welcome Back 👋
        </h1>

        <p className="mt-2 text-slate-400">
          Manage registrations, students and course structures.
        </p>

      </div>

      {/* Cards */}

      <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <h3 className="text-slate-400">
            New Registrations
          </h3>

          <p className="mt-3 text-5xl font-bold text-blue-500">
            18
          </p>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <h3 className="text-slate-400">
            Active Students
          </h3>

          <p className="mt-3 text-5xl font-bold text-green-500">
            126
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

          {[
            {
              name: "Rahul Kumar",
              course: "Python Full Stack",
            },
            {
              name: "Sai Teja",
              course: "Data Science",
            },
            {
              name: "Priya",
              course: "Java Full Stack",
            },
          ].map((student, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-5"
            >
              <div>

                <p className="font-medium">
                  {student.name}
                </p>

                <p className="text-sm text-slate-400">
                  Interested in {student.course}
                </p>

              </div>

              <button className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-500">
                View
              </button>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}