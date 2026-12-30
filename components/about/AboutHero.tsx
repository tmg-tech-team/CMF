import React from "react";
import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[500px] overflow-hidden flex items-center">
      {/* Background image — centered on subject */}
      <Image
        src="/images/founder.jpg"
        alt="The Chinelo Mbadugha Foundation — community care in action"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />

      {/* Light overlay so the image stays clear while text remains readable */}
      <div className="absolute inset-0 bg-[#111326]/30" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-24 text-center">
        <span
          className="text-[#E0E4FF] text-xs font-bold uppercase tracking-[0.25em] block mb-4 drop-shadow-sm"
          style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
        >
          Care &middot; Empower &middot; Transform Lives
        </span>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight drop-shadow-md"
          style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
        >
          About the Foundation
        </h1>
        <p
          className="mt-5 text-base sm:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow-sm"
          style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
        >
          Carrying the heart of nursing beyond clinic walls into the homes and
          communities where compassionate care is needed most.
        </p>
      </div>
    </section>
  );
}
