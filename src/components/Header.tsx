"use client";

import Link from "next/link";
import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[68px]">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-brand/90 flex items-center justify-center font-bold text-sm shadow-glow">
              K
            </div>
            <div>
              <div className="font-semibold text-[15px] leading-tight tracking-tight">KEHSS</div>
              <div className="text-[10px] text-white/40 leading-none">Kendrapara</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-[13px] font-medium text-white/60 hover:text-white transition-colors rounded-lg hover:bg-white/[0.06]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/admissions"
              className="px-4 py-2 text-[13px] font-semibold bg-brand hover:bg-brand-light rounded-full transition-colors"
            >
              Admissions
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-white/80 hover:bg-white/10 transition-colors"
            aria-label="Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <nav className="lg:hidden pb-4 border-t border-white/10">
            <div className="flex flex-col gap-0.5 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-[15px] font-medium text-white/70 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admissions"
                onClick={() => setIsOpen(false)}
                className="mt-2 mx-2 text-center py-3 text-sm font-semibold bg-brand rounded-xl"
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