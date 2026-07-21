export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 mb-6">
            🚀 Software Engineer Training Platform
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Become a{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Software Engineer
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg text-slate-300 leading-8">
            Learn programming, build industry-level projects, complete
            internships, and earn certificates that help you stand out during
            placements.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <button className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/30 transition hover:scale-105">
              Explore Programmes
            </button>

            <button className="border border-slate-700 hover:border-blue-500 hover:bg-slate-900 px-7 py-3 rounded-xl transition">
              Learn More
            </button>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-14">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-400">500+</h2>
              <p className="text-sm text-slate-400 mt-1">
                Students
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-400">50+</h2>
              <p className="text-sm text-slate-400 mt-1">
                Projects
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-400">100%</h2>
              <p className="text-sm text-slate-400 mt-1">
                Certificates
              </p>
            </div>

          </div>

        </div>

        {/* Right Card */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl">

          <h2 className="text-3xl font-bold mb-2">
            Register Your Interest
          </h2>

          <p className="text-slate-400 mb-8">
            Start your journey with Zelvora Academy today.
          </p>

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 outline-none focus:border-blue-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 outline-none focus:border-blue-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-4 font-semibold hover:bg-blue-700 transition"
            >
              Register Now
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}