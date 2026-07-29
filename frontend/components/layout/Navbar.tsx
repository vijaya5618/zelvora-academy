"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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

        <Link href="/" className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="Zelvora Academy"
            width={60}
            height={60}
            priority
          />

          <div>
            <h1 className="text-2xl font-bold text-white">
              Zelvora Academy
            </h1>

            <p className="text-xs text-slate-400">
              Learn • Build • Get Certified
            </p>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-slate-300 hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/login">
            <button className="text-slate-300 hover:text-white">
              Login
            </button>
          </Link>

          <a href="#register">
            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-white">
              Get Started
              <ArrowRight size={18} />
            </button>
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden rounded-xl border border-slate-700 p-3 text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-6 py-6">
          <div className="flex flex-col gap-5">

            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                {item.name}
              </a>
            ))}

            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-white"
            >
              Login
            </Link>

            <a
              href="#register"
              onClick={() => setIsOpen(false)}
            >
              <button className="w-full rounded-xl bg-blue-600 py-3 text-white font-semibold">
                Get Started
              </button>
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}