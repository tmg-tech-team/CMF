export default function Focus() {
  const focusAreas = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Community Health Outreach",
      description:
        "Bringing health checks, screenings and basic care directly into communities with limited access to services.",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Health Education & Awareness",
      description:
        "Practical, accessible teaching on prevention, hygiene, nutrition and knowing when to seek care.",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Maternal & Child Wellbeing",
      description:
        "Supporting mothers, newborns and young children through the most vulnerable seasons of life.",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: "Support for Vulnerable Families",
      description:
        "Standing alongside families facing illness or hardship with care, guidance and practical help.",
    },
  ];

  return (
    <>
      {/* Where We Focus Section */}
      <section className="py-8 bg-[#FBFBFE] px-4" id="focus">
        <div className="max-w-7xl mx-auto  sm:px-4 lg:px-4">

          {/* Section Header */}
          <div className="max-w-2xl md:mb-12 mb-6">
            <span
              className="text-[#5D64BA] text-xs font-bold uppercase tracking-widest block mb-4"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Where We Focus
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1D36] leading-tight mb-5"
              style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
            >
              Healthier people. Stronger families.{" "}
              <span className="italic text-[#5D64BA]">Thriving communities.</span>
            </h2>
            <p
              className="text-base text-slate-500 leading-relaxed"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Our work is rooted in nursing and public health: meeting people where
              they are, treating the whole person, and leaving communities better
              equipped than we found them.
            </p>
          </div>

          {/* 2x2 Focus Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="group bg-white border border-slate-200/80 rounded-2xl p-6 hover:border-[#5D64BA]/30 hover:shadow-md hover:shadow-[#5D64BA]/10 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="shrink-0 mt-0.5 w-9 h-9 rounded-xl bg-[#5D64BA]/10 flex items-center justify-center text-[#5D64BA] group-hover:bg-[#5D64BA] group-hover:text-white transition-colors duration-300">
                    {area.icon}
                  </div>
                  {/* Text */}
                  <div>
                    <h3
                      className="text-base font-bold text-[#1A1D36] mb-1.5"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {area.title}
                    </h3>
                    <p
                      className="text-sm text-slate-500 leading-relaxed"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Our Promise Banner */}
      <section className="relative bg-[#5D64BA] py-16 overflow-hidden">
        {/* Decorative watermark logo */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none select-none pr-10">
          <svg className="w-52 h-52 text-white" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M48 30C42 22 30 20 22 28C13 37 13 63 22 72C30 80 42 78 48 70" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M80 82C80 82 55 60 55 42C55 30 65 24 74 27C77 28 79 30 80 32C81 30 83 28 86 27C95 24 105 30 105 42C105 60 80 82 80 82Z" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M80 44V56M74 50H86" stroke="white" strokeWidth="4" strokeLinecap="round"/>
            <path d="M60 50H70L73 45L77 55L80 48L83 52L87 50H100" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M112 25H138M112 48H132M112 25V75" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="text-white/60 text-xs font-bold uppercase tracking-widest block mb-5"
            style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
          >
            Our Promise
          </span>
          <p
            className="text-white text-xl sm:text-2xl lg:text-3xl font-medium leading-relaxed"
            style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
          >
            Every life we touch will be met with the same dignity, skill and
            compassion a nurse brings to the bedside.
          </p>
        </div>
      </section>
    </>
  );
}
