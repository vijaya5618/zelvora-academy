"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  LogOut,
  ChevronDown,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Student {
  fullName: string;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [student, setStudent] = useState<Student | null>(null);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedStudent = localStorage.getItem("student");

    if (!storedStudent) {
      router.push("/login");
      return;
    }

    setStudent(JSON.parse(storedStudent));
  }, [router]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const menu = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "My Courses",
      href: "/dashboard/courses",
      icon: BookOpen,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("student");
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Sidebar */}

      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">

        <div className="border-b border-slate-800 p-6">

          <h1 className="text-2xl font-bold text-blue-500">
            Zelvora Academy
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Student Portal
          </p>

        </div>

        <nav className="flex-1 p-4 space-y-2">

          {menu.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800 text-slate-300"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}

        </nav>

        <div className="border-t border-slate-800 p-4">

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-400 hover:bg-red-600 hover:text-white transition"
          >
            <LogOut size={20} />
            Logout
          </button>

        </div>

      </aside>

      {/* Main */}

      <div className="flex flex-1 flex-col">

        {/* Top Navbar */}

        <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-slate-950 px-8">

          <div>

            <h2 className="text-2xl font-bold">
              Student Dashboard
            </h2>

            <p className="text-sm text-slate-400">
              Welcome back!
            </p>

          </div>

          {/* Profile Dropdown */}

          <div
            className="relative"
            ref={dropdownRef}
          >

            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-slate-800 transition"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-semibold">
                {student?.fullName?.charAt(0).toUpperCase() || "S"}
              </div>

              <div className="text-left">

                <p className="font-semibold">
                  {student?.fullName || "Student"}
                </p>

                <p className="text-sm text-slate-400">
                  Student
                </p>

              </div>

              <ChevronDown size={18} />

            </button>

            {open && (

              <div className="absolute right-0 mt-3 w-52 rounded-xl border border-slate-700 bg-slate-900 shadow-xl">

                <button
                  onClick={() => {
                    setOpen(false);
                    router.push("/dashboard/profile");
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 hover:bg-slate-800"
                >
                  <User size={18} />
                  My Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-600 hover:text-white"
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>

            )}

          </div>

        </header>

        {/* Page Content */}

        <main className="flex-1 p-8">
          {children}
        </main>

      </div>

    </div>
  );
}