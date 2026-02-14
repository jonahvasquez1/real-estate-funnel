"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-blue">JONAH</span>{" "}
          <span className="text-white">VASQUEZ</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/#about"
            className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block"
          >
            About
          </Link>
          <Link
            href="/estimate"
            className="text-sm bg-blue hover:bg-blue-light text-dark font-semibold px-5 py-2 rounded transition-colors"
          >
            Free Valuation
          </Link>
        </div>
      </div>
    </nav>
  );
}
