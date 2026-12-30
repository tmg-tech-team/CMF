"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { headerLinks, navLinks } from "@/lib/site";
import { ButtonLink } from "@/components/ui/brand";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const renderLinks = (items: { name: string; href: string }[], className: string) =>
    items.map((link) => {
      const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
      return (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={() => setOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`block whitespace-nowrap transition-colors hover:text-indigo-deep ${className} ${
              active ? "text-indigo-deep underline decoration-2 underline-offset-8" : "text-night"
            }`}
          >
            {link.name}
          </Link>
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 xl:py-5">
        <Link href="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-3">
          <Image
            src="/emblem.png"
            alt=""
            width={72}
            height={37}
            loading="eager"
            className="w-14 sm:w-[4.5rem]"
          />
          <span className="font-serif text-[1.0625rem] leading-[1.15] font-semibold tracking-wide text-night sm:text-xl">
            <span className="hidden font-sans text-[0.6875rem] tracking-[0.28em] text-indigo-deep uppercase sm:block">The</span>
            Chinelo Mbadugha <br className="sm:hidden" />
            Foundation
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-9">{renderLinks(headerLinks, "py-2 text-[0.9375rem] font-medium")}</ul>
        </nav>

        <div className="hidden xl:block">
          <ButtonLink href="/donate" arrow={false}>
            Donate
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-white text-night xl:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Menu"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line px-5 py-4 sm:px-8 xl:hidden">
          <ul>{renderLinks(navLinks, "border-b border-line/60 py-4 font-serif text-2xl font-semibold")}</ul>
          <div className="mt-6 mb-2 grid grid-cols-2 gap-3" onClick={() => setOpen(false)}>
            <ButtonLink href="/contact" tone="secondary" arrow={false}>
              Contact Us
            </ButtonLink>
            <ButtonLink href="/donate" arrow={false}>
              Donate
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
