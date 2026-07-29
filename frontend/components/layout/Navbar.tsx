
"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";

export default function Navbar() {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Programmes", href: "#programmes" },
    { name: "Pricing", href: "#pricing" },
    { name: "Internship", href: "#internship" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="Zelvora Academy"
            width={60}
            height={60}
            priority
            className="object-contain"
          />

          <div>
            <h1 className="text-2xl font-bold text-white">
              Zelvora Academy
            </h1>

            <p className="text-xs text-slate-400 tracking-wide">
              Learn • Build • Get Certified
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-slate-300 font-medium transition hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">

          <Link href="/login">
            <button className="text-slate-300 hover:text-white transition font-medium">
              Login
            </button>
          </Link>

          <a href="#register">
            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold transition duration-300 hover:bg-blue-700 hover:scale-105 shadow-lg shadow-blue-600/20">
              Get Started
              <ArrowRight size={18} />
            </button>
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden rounded-xl border border-slate-700 p-3 text-white hover:bg-slate-800 transition">
          <Menu size={24} />
        </button>

      </div>
    </nav>
  );
}