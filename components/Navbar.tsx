"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-orange-500 text-2xl">🌴</span>
            <span className="font-bold text-xl text-gray-900">TriniRental</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/listings" className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
              Browse Properties
            </Link>
            <Link
              href="/listings"
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium"
            >
              Find a Stay
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-50"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          <Link href="/listings" className="text-gray-600 font-medium" onClick={() => setMenuOpen(false)}>
            Browse Properties
          </Link>
          <Link
            href="/listings"
            className="bg-orange-500 text-white px-4 py-2 rounded-lg text-center font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Find a Stay
          </Link>
        </div>
      )}
    </nav>
  );
}
