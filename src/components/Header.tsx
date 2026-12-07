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
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-neutral-200/80 shadow-soft"
          : "bg-white/80 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[70px]">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center text-white font-display font-bold text-lg group-hover:scale-105 transition-transform shadow-brand">
              K
            </div>
            <div className="leading-none">
              <div className="font-display font-bold text-lg tracking-tight text-neutral-900">KEHSS</div>
              <div className="text-[10px] text-neutral-400 tracking-wide mt-0.5">Kendrapara</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-[13px] font-semibold text-neutral-600 hover:text-brand transition-colors rounded-lg hover:bg-brand-muted"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/admissions"
            className="hidden lg:inline-flex px-5 py-2.5 text-[13px] font-bold text-white bg-brand hover:bg-brand-dark rounded-full transition-all shadow-brand hover:-translate-y-0.5"
          >
            Admissions
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
            aria-label="Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <nav className="lg:hidden pb-4 border-t border-neutral-100">
            <div className="flex flex-col gap-0.5 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-[15px] font-semibold text-neutral-700 hover:text-brand hover:bg-brand-muted rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admissions"
                onClick={() => setIsOpen(false)}
                className="mt-2 mx-2 text-center py-3 text-sm font-bold text-white bg-brand rounded-xl"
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
