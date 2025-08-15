"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  UserButton,
} from "@clerk/nextjs";

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-gradient-to-r from-pink-100 via-rose-100 to-purple-100 shadow-md fixed top-0 left-0 z-50 backdrop-blur-md bg-opacity-60 border-b border-pink-200">
      <div className="mx-auto flex items-center justify-between px-6 py-3 md:py-4">
        {/* Logo */}
        <div>
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/logo.png"
              alt="Logo"
              width={40}
              height={40}
              className="rounded-full border-2 border-white shadow-sm"
            />
            <span className="hidden md:inline text-2xl font-bold text-rose-700 tracking-wide select-none">
              Campus Connect
            </span>
          </Link>
        </div>

        {/* Right-side nav */}
        <div className="flex items-center">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-rose-700 font-medium text-lg">
            <Link
              href="/"
              className="relative group px-2 py-1 hover:text-rose-500 transition-colors"
            >
              Home
              <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-rose-400 transition-all rounded"></span>
            </Link>
            <Link
              href="/resources"
              className="relative group px-2 py-1 hover:text-rose-500 transition-colors"
            >
              Resources
              <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-rose-400 transition-all rounded"></span>
            </Link>
            <Link
              href="/events"
              className="relative group px-2 py-1 hover:text-rose-500 transition-colors"
            >
              Events
              <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-rose-400 transition-all rounded"></span>
            </Link>

            <SignedOut>
              <SignInButton mode="modal">
                <button className="bg-white text-rose-600 font-semibold px-4 py-1 rounded-md shadow-sm hover:bg-rose-100 transition">
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden ml-3 p-2 rounded hover:bg-rose-200 transition"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-8 h-8 text-rose-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8h16M4 16h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/80 backdrop-blur-sm shadow rounded-b-lg px-6 py-4 space-y-3">
          <Link
            href="/"
            className="block text-rose-800 font-medium hover:text-rose-500 transition"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/resources"
            className="block text-rose-800 font-medium hover:text-rose-500 transition"
            onClick={() => setMenuOpen(false)}
          >
            Resources
          </Link>
          <Link
            href="/events"
            className="block text-rose-800 font-medium hover:text-rose-500 transition"
            onClick={() => setMenuOpen(false)}
          >
            Events
          </Link>
          <SignedOut>
            <SignInButton mode="modal">
              <button
                className="w-full text-rose-600 font-semibold border border-rose-400 rounded-md py-2 hover:bg-rose-50 transition"
                onClick={() => setMenuOpen(false)}
              >
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <SignOutButton>
              <button
                className="w-full text-rose-600 font-semibold border border-rose-400 rounded-md py-2 hover:bg-rose-50 transition"
                onClick={() => setMenuOpen(false)}
              >
                Sign Out
              </button>
            </SignOutButton>
          </SignedIn>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
