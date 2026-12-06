"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/facilities", label: "Facilities" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-stone-200 shadow-soft"
          : "bg-white/80 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-crimson flex items-center justify-center text-white font-serif font-bold text-lg tracking-tight shadow-sm group-hover:bg-crimson-dark transition-colors duration-200">
              K
            </div>
            <div className="hidden sm:block">
              <div className="font-serif font-bold text-[17px] text-charcoal leading-none tracking-tight">
                KEHSS
              </div>
              <div className="text-[11px] text-stone-500 tracking-[0.08em] uppercase mt-0.5">
                Kendrapara
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-[13.5px] font-medium text-stone-600 hover:text-crimson transition-colors duration-200 rounded-md hover:bg-crimson/[0.04]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/admissions"
              className="inline-flex items-center px-4 py-2 text-[13px] font-semibold text-white bg-crimson hover:bg-crimson-dark rounded-full transition-colors duration-200 shadow-sm"
            >
              Admissions
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <nav className="md:hidden pb-5 border-t border-stone-100">
            <div className="flex flex-col gap-0.5 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-[15px] font-medium text-stone-700 hover:text-crimson hover:bg-crimson/[0.04] rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admissions"
                onClick={() => setIsOpen(false)}
                className="mt-2 mx-2 px-4 py-3 text-center text-[14px] font-semibold text-white bg-crimson rounded-lg"
              >
                Admissions 2026-27
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}