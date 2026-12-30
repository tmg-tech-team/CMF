import React from "react";
import Image from "next/image";
import Link from "next/link";

const credentials = [
  { label: "RN", desc: "Registered Nurse" },
  { label: "RPHN", desc: "Registered Public Health Nurse" },
  { label: "BNSc", desc: "Bachelor of Nursing Science" },
];

const timeline = [
  {
    year: "The Beginning",
    text: "Chinelo founded CMF to extend the reach of nursing care beyond clinic walls — directly into homes and communities across Nigeria.",
  },
  {
    year: "Public Health Work",
    text: "Drawing on her RPHN training, she launched structured outreach programmes: free health screenings, maternal health visits, and community health education sessions.",
  },
  {
    year: "Self-Healthcare Week 2024",
    text: "Chinelo led a landmark Self-Healthcare Week initiative, equipping hundreds of individuals with practical, potentially life-saving health knowledge.",
  },
  {
    year: "Growing Impact",
    text: "CMF continues to expand — building partnerships, training community health workers, and reaching more vulnerable families with dignified, nurse-led care.",
  },
];

const missionPillars = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Community Outreach",
    desc: "Free health screenings and check-ups brought directly into underserved neighbourhoods.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Maternal & Child Care",
    desc: "Protecting mothers and children during the most vulnerable seasons of their lives.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Health Awareness",
    desc: "Clear, practical guidance on disease prevention, hygiene, and nutrition for every household.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Family Relief Support",
    desc: "Standing beside families facing illness or hardship with dignified, sustained care.",
  },
];

export default function AboutFounder() {
  return (
    <section className="w-full bg-white py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-10 ">

        {/* ── Scroll grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-start">

          {/* LEFT: Text — scrolls inside fixed height container on desktop */}
          <div
            className="md:space-y-8 space-y-4 lg:h-[680px] lg:overflow-y-auto lg:pr-5 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
          >
            {/* Eyebrow + heading */}
            <div>
              <span
                className="text-[#5D64BA] text-xs font-bold uppercase tracking-[0.25em] block mb-3"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Meet the Founder
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1D36] leading-tight"
                style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
              >
                A nurse who refused to{" "}
                <span className="italic text-[#5D64BA]">stop at the ward door.</span>
              </h2>
            </div>

            {/* Intro paragraphs */}
            <p
              className="text-base sm:text-lg text-[#1A1D36] leading-relaxed font-medium"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Chinelo Mbadugha is a registered nurse and public health practitioner
              with years of frontline clinical experience. Her career has always been
              shaped by one persistent question:{" "}
              <em className="not-italic font-semibold text-[#5D64BA]">
                what happens to the patient after they leave?
              </em>
            </p>

            <p
              className="text-base text-slate-600 leading-relaxed"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              She watched families struggle with preventable illness, mothers go
              without antenatal care, and children suffer from conditions a single
              informed visit could have caught early. Rather than accept those gaps
              as inevitable, she built the Chinelo Mbadugha Foundation to close
              them — one outreach, one screening, one home visit at a time.
            </p>

            <p
              className="text-base text-slate-600 leading-relaxed"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              The foundation is nurse-led at every level. That means every
              programme, every piece of guidance, and every family visit is
              grounded in registered clinical practice — not guesswork. The same
              standards of care Chinelo applied at the bedside now travel into
              the community with every CMF outreach team.
            </p>

            {/* Timeline */}
            <div className="space-y-5 pt-2">
              {timeline.map((t, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#5D64BA] mt-1.5 shrink-0" />
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 bg-[#5D64BA]/25 mt-1 min-h-[32px]" />
                    )}
                  </div>
                  <div className="pb-4">
                    <span
                      className="text-xs font-bold uppercase tracking-widest text-[#5D64BA] block mb-1"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {t.year}
                    </span>
                    <p
                      className="text-sm text-slate-600 leading-relaxed"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {t.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Our Mission — bullet points */}
            <div>
              <span
                className="text-[#5D64BA] text-xs font-bold uppercase tracking-[0.25em] block mb-3"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Our Mission
              </span>
              <ul className="space-y-2.5">
                {missionPillars.map((p) => (
                  <li
                    key={p.title}
                    className="flex items-start gap-3"
                    style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                  >
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#5D64BA] shrink-0" />
                    <span className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-[#1A1D36]">{p.title}</span>
                      {" — "}
                      {p.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-white bg-[#5D64BA] hover:bg-[#4E54A4] transition-all text-sm shadow-sm"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Support the foundation &rarr;
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-medium text-[#1A1D36] hover:bg-slate-50 border border-slate-300 transition-all text-sm"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Get in touch &rarr;
              </Link>
            </div>
          </div>

          {/* RIGHT: Image — fixed height, matches the text container */}
          <div className="hidden lg:flex flex-col gap-5">
            {/* Portrait — fixed height */}
            <div className="relative w-full h-[560px] rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100">
                <Image
                  src="/images/founder.jpg"
                  alt="Chinelo Mbadugha, RN, RPHN, BNSc — Founder of The Chinelo Mbadugha Foundation"
                  fill
                  priority
                  sizes="45vw"
                  className="object-cover object-top"
                />
                {/* Credential badge overlay at bottom of photo */}
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#111326]/90 via-[#111326]/50 to-transparent">
                  <p
                    className="text-white text-xl font-bold"
                    style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
                  >
                    Chinelo Mbadugha
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {credentials.map((c) => (
                      <span
                        key={c.label}
                        title={c.desc}
                        className="text-[10px] font-bold uppercase tracking-widest text-[#A5B4FC] bg-[#5D64BA]/30 border border-[#5D64BA]/50 px-2.5 py-0.5 rounded-full"
                        style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                      >
                        {c.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Founder quote card below image */}
              <blockquote className="mt-5 p-5 rounded-xl bg-[#5D64BA]/8 border-l-4 border-[#5D64BA]">
                <p
                  className="text-base italic text-[#1A1D36] leading-relaxed"
                  style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
                >
                  &ldquo;Every life we touch will be met with the same dignity,
                  clinical skill, and compassion a nurse brings to the bedside.&rdquo;
                </p>
                <footer
                  className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#5D64BA]"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  — Chinelo Mbadugha, Founder
                </footer>
              </blockquote>
            </div>

          {/* Mobile: show image above text on small screens */}
          <div className="lg:hidden order-first">
            <div className="relative w-full max-w-sm mx-auto aspect-[4/5] rounded-md md:rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-slate-100">
              <Image
                src="/images/founder.jpg"
                alt="Chinelo Mbadugha, Founder"
                fill
                sizes="90vw"
                className="object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#111326]/90 to-transparent">
                <p
                  className="text-white text-lg font-bold"
                  style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
                >
                  Chinelo Mbadugha
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {credentials.map((c) => (
                    <span
                      key={c.label}
                      className="text-[9px] font-bold uppercase tracking-widest text-[#A5B4FC] bg-[#5D64BA]/30 border border-[#5D64BA]/50 px-2 py-0.5 rounded-full"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {c.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
