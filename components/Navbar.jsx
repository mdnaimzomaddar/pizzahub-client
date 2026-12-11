"use client";

import { useState } from "react";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Browse Menu" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-red-700">
          🍕 PizzaHub
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-gray-700 hover:text-red-600"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="font-medium text-gray-700 hover:text-red-600"
          >
            Sign In
          </Link>
          <Link
            href="/register"
                className={cn(buttonVariants(), "bg-red-600 text-white hover:bg-red-700")}
            >
            Sign Up
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <HiMenu size={26} /> : <HiX size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-4 border-t bg-white px-4 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-medium text-gray-700"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/login" onClick={() => setOpen(false)} className="font-medium text-gray-700">
            Sign In
          </Link>
          <Link
            href="/register"
            onClick={() => setOpen(false)}
            className={cn(buttonVariants(), "bg-red-600 text-white hover:bg-red-700")}
          >
            Sign Up
          </Link>
        </div>
      )}
    </header>
  );
}