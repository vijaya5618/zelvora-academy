"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  LogOut,
  Bell,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Students",
    href: "/admin/students",
    icon: Users,
  },
  {
    name: "Course Structure",
    href: "/admin/course-structure",
    icon: BookOpen,
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("admin");
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      {/* Sidebar */}

      <aside className="flex w-72 flex-col border-r border-slate-800 bg-slate-900">
        {/* Logo */}

        <div className="border-b border-slate-800 p-6">
          <h1 className="text-2xl font-bold text-blue-500">
            Zelvora Academy
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Admin Panel
          </p>
        </div>

        {/* Navigation */}

        <nav className="flex-1 space-y-2 p-4">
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
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}

          {/* Logout */}

          <button
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-600 hover:text-white"
          >
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}

      <div className="flex-1">
        {/* Topbar */}

        <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-slate-950 px-8">
          <div>
            <h2 className="text-2xl font-bold">
              Admin Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative">
              <Bell />

              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs">
                3
              </span>
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold">
                A
              </div>

              <div>
                <p className="font-semibold">
                  Admin
                </p>

                <p className="text-sm text-slate-400">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}

        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}