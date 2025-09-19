"use client"
import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // icons
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold text-blue-600">
          MyBrand
        </a>

        {/* Desktop Nav */}
        <nav className="hidden space-x-8 md:flex">
          <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition">
            Dashboard
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600 transition">
            About
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600 transition">
            Services
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600 transition">
            Contact
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden space-x-4 md:flex">
          <Link
            href="/login"
            className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50 transition"
          >
            Login
          </Link>
          <a
            href="/signup"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
          >
            Sign Up
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <nav className="flex flex-col space-y-4 p-6">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              About
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Services
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Contact
            </a>
            <hr />
            <a
              href="/login"
              className="rounded-lg border border-blue-600 px-4 py-2 text-center text-blue-600 hover:bg-blue-50 transition"
            >
              Login
            </a>
            <a
              href="/signup"
              className="rounded-lg bg-blue-600 px-4 py-2 text-center text-white hover:bg-blue-700 transition"
            >
              Sign Up
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;