import React from "react";
import Link from "next/link";

const light = "text-body [--heading:var(--color-ink)] [--subheading:var(--color-night)] [--accent:var(--color-indigo)] [--eyebrow:var(--color-indigo-deep)]";
const dark = "[--heading:#fff] [--subheading:#fff] [--accent:#bcc0ea] [--eyebrow:#d6d9f3]";

const sectionTones = {
  white: `bg-paper ${light}`,
  pale: `bg-mist ${light}`,
  dark: `bg-ink text-line ${dark}`,
  indigo: `bg-indigo text-white ${dark} [--accent:#fff]`,
} as const;

const cardTones = {
  white: `border border-line/70 bg-white ${light}`,
  lavender: `bg-lavender ${light}`,
  dark: `bg-night text-line shadow-xl shadow-night/20 ${dark}`,
} as const;

const buttonTones = {
  primary: "bg-indigo text-white shadow-lg shadow-indigo/25 hover:bg-indigo-deep",
  secondary: "border border-line bg-white text-ink hover:border-indigo",
  light: "bg-white text-ink hover:bg-lavender",
} as const;

type ButtonTone = keyof typeof buttonTones;

export function buttonClass(tone: ButtonTone = "primary") {
  return `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-center text-base font-semibold transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-60 ${buttonTones[tone]}`;
}

export function ButtonLink({
  href,
  tone = "primary",
  arrow = true,
  children,
}: {
  href: string;
  tone?: ButtonTone;
  arrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(tone)}>
      {children}
      {arrow && (
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4 shrink-0 fill-none stroke-current stroke-[1.5] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
        >
          <path d="M2 8h12M9 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </Link>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-xs font-semibold tracking-[0.28em] text-(--eyebrow) uppercase">{children}</p>
  );
}

export function Section({
  tone = "white",
  id,
  children,
}: {
  tone?: keyof typeof sectionTones;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`${sectionTones[tone]} px-5 py-20 sm:px-8 lg:py-28`}>
      <div className="reveal mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

/** Wrap one phrase of the title in <em> for the indigo italic accent. */
export function SectionHeading({
  title,
  eyebrow,
  intro,
}: {
  title: React.ReactNode;
  eyebrow?: string;
  intro?: string;
}) {
  return (
    <div className="mb-12 max-w-4xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-4xl lg:text-6xl">{title}</h2>
      {intro && <p className="mt-6 max-w-3xl text-lg leading-relaxed">{intro}</p>}
    </div>
  );
}

export function Card({
  tone = "white",
  id,
  className = "",
  children,
}: {
  tone?: keyof typeof cardTones;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className={`${cardTones[tone]} rounded-[1.75rem] p-6 sm:p-8 ${className}`}>
      {children}
    </div>
  );
}

/** Soft indigo light behind the top of each page. */
export const glowClass =
  "bg-paper bg-[radial-gradient(60rem_36rem_at_88%_0%,var(--color-lavender),transparent_70%),radial-gradient(40rem_30rem_at_0%_100%,var(--color-mist),transparent_70%)]";

export function PageHero({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className={`${glowClass} ${light} border-b border-line/60 px-5 py-16 sm:px-8 lg:py-24`}>
      <div className="mx-auto max-w-7xl">
        <h1 className="max-w-5xl text-[3.25rem] leading-[1.02] lg:text-[5.5rem]">{title}</h1>
        {children && <div className="mt-7 max-w-3xl space-y-4 text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{children}</div>}
      </div>
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-(--accent) leading-relaxed">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function StatusTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-lavender px-3 py-1 text-sm font-semibold text-indigo-deep">
      {children}
    </span>
  );
}
