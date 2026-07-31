"use client";

import { useState } from "react";
import api from "@/lib/axios";

export default function Hero() {
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    qualification: "",
    courseInterested: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/register", formData);

      setShowSuccess(true);

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        qualification: "",
        courseInterested: "",
      });

      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2">

        {/* Left Content */}
        <div>

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            🚀 Software Engineer Training Platform
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold leading-tight md:text-6xl">
            Become a{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Software Engineer
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Learn programming, build industry-level projects,
            complete internships, and earn certificates that
            help you stand out during placements.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#programmes"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3 font-semibold shadow-lg shadow-blue-600/30 transition duration-300 hover:scale-105 hover:bg-blue-700"
            >
              Explore Programmes
            </a>

            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-7 py-3 transition duration-300 hover:border-blue-500 hover:bg-slate-900"
            >
              Learn More
            </a>

          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-4">

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-400">
                5000+
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Students
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-400">
                673+
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Projects
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-400">
                100%
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Certificates
              </p>
            </div>

          </div>

        </div>

        {/* Right Registration Card */}
        <div
          id="register"
          className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl backdrop-blur-xl"
        >

          <h2 className="mb-2 text-3xl font-bold">
            Register Your Interest
          </h2>

          <p className="mb-8 text-slate-400">
            Start your journey with Zelvora Academy today.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
                       <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white placeholder-slate-400 outline-none transition focus:border-blue-500"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white placeholder-slate-400 outline-none transition focus:border-blue-500"
              required
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white placeholder-slate-400 outline-none transition focus:border-blue-500"
              required
            />

            <select
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-slate-300 outline-none transition focus:border-blue-500"
              required
            >
              <option value="">Select Qualification</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Diploma">Diploma</option>
              <option value="B.Tech">B.Tech</option>
              <option value="B.E.">B.E.</option>
              <option value="BCA">BCA</option>
              <option value="B.Sc">B.Sc</option>
              <option value="M.Tech">M.Tech</option>
              <option value="MCA">MCA</option>
              <option value="M.Sc">M.Sc</option>
              <option value="Other">Other</option>
            </select>

            <select
              name="courseInterested"
              value={formData.courseInterested}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-slate-300 outline-none transition focus:border-blue-500"
              required
            >
              <option value="">Select Course Interested</option>

              <option value="Software Engineer Trainee">
                Software Engineer Trainee
              </option>

              <option value="Data Science & AI">
                Data Science & AI
              </option>

              <option value="Web Development">
                Web Development
              </option>
            </select>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <svg
                    className="h-5 w-5 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-20"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-100"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>

                  Registering...
                </div>
              ) : (
                "Register Now"
              )}
            </button>

          </form>

        </div>

      </div>
            {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md animate-fadeIn">

          <div className="relative w-[92%] max-w-md overflow-hidden rounded-3xl border border-green-500/40 bg-slate-900 p-8 shadow-[0_0_40px_rgba(34,197,94,0.35)] animate-scaleIn">

            {/* Animated Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-blue-500/10"></div>

            <div className="relative z-10 flex flex-col items-center">

              {/* Success Icon */}
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-500/20 ring-8 ring-green-500/10 animate-bounce">

                <svg
                  className="h-12 w-12 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>

              </div>

              <h2 className="text-3xl font-bold text-white">
                Registration Successful 🎉
              </h2>

              <p className="mt-5 text-center text-slate-300 leading-7">
                Thank you for registering with
                <span className="font-semibold text-blue-400">
                  {" "}Zelvora Academy
                </span>
                .
                <br /><br />
                Our admissions team will contact you shortly to guide you through the next steps.
              </p>

              <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/10 px-5 py-3 text-sm text-green-300">
                📞 Expect a call or email from our team soon.
              </div>

              <button
                onClick={() => setShowSuccess(false)}
                className="mt-8 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700"
              >
                Awesome 🚀
              </button>

            </div>

          </div>

        </div>
      )}

    </section>
  );
}