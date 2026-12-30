import React from "react";
import Image from "next/image";

export function Hero() {
  return (
   <div>
     <section className="w-full bg-white ">
      <div className="max-w-7xl mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap- lg:gap-12 items-center">
          {/* Left Column: Exactly Matching Image 3 Content Structure */}
          <div className="lg:col-span-6 px-4 sm:px-6 lg:pl-14 pt-32 pb-10 flex flex-col justify-center">
            {/* Main Headline */}
            <h1
              className="font-serif text-4xl sm:text-5xl lg:text-[4.55rem] font-bold text-[#112240] leading-[1.01] mb-6"
              style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
            >
              Care that reaches <br />
              <span className="text-[#5D64BA] underline decoration-[#5D64BA] decoration-4 underline-offset-8">
                every life.
              </span>
            </h1>

            {/* Description Text */}
            <p className="font-sans text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
              Founded by registered nurse Chinelo Mbadugha, we carry the heart
              of nursing into communities, bringing compassionate care, health
              education and lasting support to the people who need it most.
            </p>

            {/* Founding Principle Box (Exactly like Image 3) */}
            <div className="border-l-4 border-[#5D64BA] pl-4 py-2 my-2">
              <p className="font-sans text-slate-700 italic text-base leading-relaxed">
                &ldquo;No one should be too poor, too far, or too unseen to
                receive care.&rdquo;
              </p>
              <p className="font-sans text-xs font-semibold text-[#5D64BA] mt-1.5">
                — Chinelo Mbadugha Founding Principle
              </p>
            </div>

            {/* Action Buttons (Exactly like Image 3) */}
            <div className="flex flex-wrap items-center gap-4 mt-6">
              <a
                href="/donate"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-sans font-semibold text-white bg-[#5D64BA] hover:bg-[#4E54A4] transition-all text-sm shadow-sm"
              >
                <span>Support our mission</span>
                <span aria-hidden="true">&rarr;</span>
              </a>

              <a
                href="/partnership"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-sans font-medium text-slate-900 hover:bg-slate-50 border border-slate-900 transition-all text-sm"
              >
                <span>Partner with CMF</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Framed Image (Exactly like Image 3) */}
          <div className="lg:col-span-6 relative w-full h-[420px] lg:h-auto min-h-full">
              <Image
                src="/img.jpg"
                alt="Maternal Initiative Africa"
                fill
                priority
                className="object-cover object-center"
              />
            </div>
        </div>
      </div>
    </section>
    {/* 4-Column Pillar Strip (Matching Reference Design with CMF Brand Colors) */}
    <div className="border-y border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-200">
          {[
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              ),
              label: "Care",
              sub: "Compassionate, dignified presence",
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
              label: "Empower",
              sub: "Equipping families & caregivers",
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ),
              label: "Transform Lives",
              sub: "Lasting change in communities",
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              ),
              label: "Compassion & Dignity",
              sub: "Community care without barriers",
            },
          ].map((pillar) => (
            <div key={pillar.label} className="flex items-start gap-3 px-6 py-5">
              <span className="mt-0.5 text-[#5D64BA] shrink-0">{pillar.icon}</span>
              <div>
                <p
                  className="text-sm font-bold text-[#1A1D36]"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  {pillar.label}
                </p>
                <p
                  className="text-xs text-slate-500 mt-0.5 leading-snug"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  {pillar.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
   </div>
  );
}
