export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white">

      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-center gap-3 text-sm font-medium">

        <span className="animate-pulse">🚀</span>

        <span>
          Admissions Open for the <strong>Software Engineer Trainee Programme</strong>
        </span>

        <span className="hidden md:inline text-blue-100">
          |
        </span>

        <span className="hidden md:inline text-blue-100">
          Virtual Internship Included
        </span>

        <span className="hidden md:inline text-blue-100">
          |
        </span>

        <span className="hidden md:inline">
          Industry Certificate
        </span>

      </div>

    </div>
  );
}