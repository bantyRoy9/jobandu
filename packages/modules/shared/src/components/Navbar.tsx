"use client";

import Link from "next/link";

const links = ["Home", "Services", "About Us", "For Applicants", "Job Listings", "Contact"];

export const Navbar = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-white font-bold shadow-green">
            J
          </div>
          <span className="text-white font-display text-xl font-bold">
            job<span className="text-primary">andu</span>
          </span>
        </div>

        {/* NAV */}
        <nav className="hidden md:flex gap-2">
          {links.map((item) => (
            <Link
              key={item}
              href="#"
              className="px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-md relative"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* LANG */}
        <div className="hidden md:flex bg-white/10 border border-white/10 rounded-lg p-1">
          {["EN", "DE", "DK"].map((l, i) => (
            <button
              key={l}
              className={`px-3 py-1 text-xs font-semibold rounded ${i === 0 ? "bg-primary text-secondary" : "text-white/60"
                }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};