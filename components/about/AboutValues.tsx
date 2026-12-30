

const values = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    label: "Compassionate Care",
    desc:
      "Every person we serve is met with warmth, dignity, and the same clinical skill a nurse brings to any bedside. No one is too poor, too far, or too forgotten to receive care.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    label: "Empower Communities",
    desc:
      "We believe lasting health comes from communities that understand, advocate for, and take ownership of their own wellbeing — through knowledge, access, and solidarity.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    label: "Protect the Vulnerable",
    desc:
      "Mothers, children, and families facing illness or hardship receive prioritised, nurse-led support — because those with the greatest need deserve our greatest attention.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    label: "Evidence-Based Practice",
    desc:
      "As a nurse-led organisation we root every programme, outreach, and intervention in public health evidence and registered clinical standards — not guesswork.",
  },
];

export default function AboutValues() {
  return (
    <section className="w-full bg-[#FBFBFE] py-10 sm:py-14 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-10">
        {/* Section header */}
        <div className="max-w-2xl md:mb-14 mb-5">
          <span
            className="text-[#5D64BA] text-xs font-bold uppercase tracking-widest block mb-3"
            style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
          >
            What We Stand For
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1A1D36] leading-tight"
            style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
          >
            Principles that{" "}
            <span className="italic text-[#5D64BA]">guide every step.</span>
          </h2>
          <p
            className="mt-4 text-base text-slate-600 leading-relaxed"
            style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
          >
            From the first home visit to our widest community outreach, these
            values shape how we work, who we prioritise, and why we show up
            every single day.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v) => (
            <div
              key={v.label}
              className="flex flex-col gap-4 p-6 rounded-2xl border border-slate-200 bg-white hover:border-[#5D64BA]/40 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#5D64BA]/10 text-[#5D64BA]">
                {v.icon}
              </div>
              <h3
                className="text-lg font-bold text-[#1A1D36]"
                style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
              >
                {v.label}
              </h3>
              <p
                className="text-sm text-slate-600 leading-relaxed"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
