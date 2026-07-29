"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successPopup, setSuccessPopup] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your registered email.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://zelvora-academy-1.onrender.com/api/password-reset/request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Something went wrong.");
        return;
      }

      setSuccessPopup(true);
      setEmail("");
    } catch (error) {
      console.error(error);
      alert("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="relative w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-8 shadow-2xl">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <Image
            src="/logo.png"
            alt="Zelvora Academy"
            width={180}
            height={70}
            priority
            className="mb-4"
          />

          <h1 className="text-3xl font-bold text-white">
            Forgot Password
          </h1>

          <p className="mt-2 text-center text-slate-400">
            Enter your registered email address to raise a password reset
            request.
          </p>

          <p className="mt-2 text-center text-sm text-slate-500">
            Our support team will contact you within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 px-4">
              <Mail className="h-5 w-5 text-slate-400" />

              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-3 py-4 text-white outline-none placeholder:text-slate-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading
              ? "Submitting..."
              : "Raise Password Reset Request"}
          </button>
        </form>

        <Link
          href="/login"
          className="mt-6 flex items-center justify-center gap-2 text-blue-400 hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Login
        </Link>
      </div>

      {/* Success Popup */}
      {successPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-8 text-center shadow-2xl">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />

            <h2 className="mt-5 text-2xl font-bold text-white">
              Request Submitted
            </h2>

            <p className="mt-4 text-slate-300">
              Your password reset request has been received successfully.
            </p>

            <p className="mt-2 text-slate-400">
              Our support team will contact you within 24 hours.
            </p>

            <p className="mt-2 text-slate-500 text-sm">
              If your issue is urgent, please contact the administrator.
            </p>

            <button
              onClick={() => router.push("/login")}
              className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-500 transition"
            >
              Back to Login
            </button>
          </div>
        </div>
      )}
    </main>
  );
}