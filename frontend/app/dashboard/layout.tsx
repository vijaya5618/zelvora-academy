"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  User,
  LogOut,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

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
    {
      name: "Profile",
      href: "/dashboard/profile",
      icon: User,
    },
  ];

  const handleLogout = () => {
    // Later remove token/session here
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

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-semibold">
              V
            </div>

            <div>

              <p className="font-semibold">
                Vijay
              </p>

              <p className="text-sm text-slate-400">
                Student
              </p>

            </div>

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