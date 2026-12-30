"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About us", href: "/about" },
    { name: "Partnership", href: "/partnership" },
    { name: "Get Involved", href: "/get-involved" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 shadow-md right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white backdrop-blur-md border-b border-slate-200/80 shadow-sm shadow-slate-900/5 py-2.5 "
          : "bg-white backdrop-blur-sm border-b border-slate-200/40 py-2.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group transition-opacity hover:opacity-90"
            aria-label="The Chinelo Mbadugha Foundation Home"
          >
          <Image src='/logo2.png' alt="Logo" width={120} height={120} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname?.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-sans relative py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#5D64BA] after:transition-all after:duration-300 ${
                    isActive
                      ? "text-[#5D64BA] font-semibold after:w-full"
                      : "text-slate-700 font-medium hover:text-[#5D64BA] after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Donate / Primary CTA Button */}
            <Link
              href="/donate"
              className="inline-flex items-center justify-center text-sm font-sans font-semibold text-white bg-[#7379c3] hover:bg-[#4348A2] active:scale-[0.98] transition-all px-6 py-2.5 rounded-full shadow-md shadow-[#5258BA]/25 hover:shadow-[#5258BA]/40"
            >
              Donate
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#5258BA]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 shadow-lg">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname?.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-sans px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-[#EEF0FA] text-[#5D64BA] font-semibold"
                      : "text-slate-800 font-medium hover:text-[#5D64BA] hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 text-sm font-sans font-semibold text-white bg-[#5258BA] hover:bg-[#4348A2] rounded-full shadow-md shadow-[#5258BA]/25"
              >
                Donate
              </Link>
              <a
                href="mailto:hello@thechinelombadughafoundation.com"
                className="w-full text-center py-2 text-xs font-sans text-slate-600 hover:text-slate-900"
              >
                hello@thechinelombadughafoundation.com
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}