"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import api from "@/lib/axios";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // ==========================
      // ADMIN LOGIN
      // ==========================
      if (email.toLowerCase().endsWith("@zelvora.com")) {
        const response = await api.post("/admin/login", {
          email,
          password,
        });

        localStorage.setItem("token", response.data.token);

        localStorage.setItem(
          "admin",
          JSON.stringify(response.data.admin)
        );

        toast.success(
          response.data.message || "Admin Login Successful"
        );

        router.push("/admin");
        return;
      }

      // ==========================
      // STUDENT LOGIN
      // ==========================
      const response = await api.post("/student/login", {
        email,
        password,
      });

      console.log("Login Response:", response.data);
      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "student",
        JSON.stringify(response.data.student)
      );

      toast.success(
        response.data.message || "Student Login Successful"
      );

      router.push("/dashboard");
    } catch (error: any) {
      console.error("Login Error:", error);

      toast.error(
        error.response?.data?.message || "Invalid Email or Password"
      );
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
            Welcome Back
          </h1>

          <p className="mt-2 text-center text-slate-400">
            Sign in to continue your learning journey.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 px-4">
              <Mail className="h-5 w-5 text-slate-400" />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-3 py-4 text-white outline-none placeholder:text-slate-500"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 px-4">
              <Lock className="h-5 w-5 text-slate-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent px-3 py-4 text-white outline-none placeholder:text-slate-500"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-400">
              <input
                type="checkbox"
                className="rounded border-slate-600 bg-slate-800"
              />
              Remember me
            </label>

            <Link
              href="/forgot-password"
              className="text-blue-400 hover:text-blue-300"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-500"
          >
            Login
          </button>

        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-slate-500">
          © 2026 Zelvora Academy. All rights reserved.
        </p>

      </div>
    </main>
  );
}