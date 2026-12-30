import Link from "next/link";

export default function About() {
  return (
    <section className="md:py-20 py-10 px-4 bg-white" id="mission">
      <div className="max-w-7xl mx-auto  sm:px-4 lg:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">

          {/* Left: Section label + headline (sticky on scroll) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <span
              className="text-[#5D64BA] text-xs font-bold uppercase tracking-widest block mb-4"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Who We Are
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#1A1D36] leading-tight"
              style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
            >
              The Chinelo Mbadugha Foundation
            </h2>
            <div className="mt-5 h-[3px] w-12 bg-[#5D64BA] rounded-full" />
          </div>

          {/* Right: Body text + CTA */}
          <div className="lg:col-span-7 space-y-5">
            <p
              className="text-lg text-[#1A1D36] leading-relaxed font-medium"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              The Chinelo Mbadugha Foundation is a nurse-led non-profit organisation
              dedicated to bringing compassionate healthcare, health education, and
              lasting support directly to the individuals, families, and communities
              who need it most.
            </p>
            <p
              className="text-base text-slate-500 leading-relaxed"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Founded by registered nurse Chinelo Mbadugha, the Foundation was born
              from a simple but powerful conviction: good health is the foundation of
              a good life, and no one should be too poor, too far, or too unseen to
              receive care. We carry the heart of nursing beyond the walls of the
              clinic and into the homes and communities where it is needed most.
            </p>
            <p
              className="text-base text-slate-500 leading-relaxed"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Our work is rooted in nursing and public health meeting people where
              they are, treating the whole person, and leaving communities better
              equipped than we found them. Every life we touch will be met with the
              same dignity, skill and compassion a nurse brings to the bedside.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1A1D36] border-b-2 border-[#5D64BA] pb-0.5 hover:text-[#5D64BA] transition-colors"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                <span>Meet the Founder</span>
                <span>→</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
