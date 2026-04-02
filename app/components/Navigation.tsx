"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/products", label: "PRODUCTS" },
  { href: "/collections", label: "COLLECTIONS" },
  { href: "/science", label: "THE SCIENCE" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navigation({ activePage }: { activePage: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="w-full bg-surface-inverse px-6 md:px-[60px] py-4 flex items-center justify-between relative">
      <Link
        href="/"
        className="font-heading text-2xl text-accent-primary font-bold tracking-wide"
      >
        LipsXOXO
      </Link>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-[13px] font-medium tracking-[1.5px] transition-colors ${
              activePage === link.label
                ? "text-accent-primary font-semibold"
                : "text-fg-inverse hover:text-accent-primary"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-fg-inverse"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileOpen ? (
            <path d="M6 6l12 12M6 18L18 6" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-surface-inverse z-50 md:hidden flex flex-col py-4 px-6 gap-4 border-t border-fg-inverse/10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-[13px] font-medium tracking-[1.5px] ${
                activePage === link.label
                  ? "text-accent-primary font-semibold"
                  : "text-fg-inverse"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
