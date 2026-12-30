import React from "react";
import Link from "next/link";

export default function GetInvolved() {
  return (
    <div className="w-full bg-white">
      {/* Get Involved Section */}
      <section className="py-14" id="involved">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-xl mb-12">
            <span
              className="text-[#5D64BA] text-xs font-bold uppercase tracking-widest block mb-3"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Get Involved
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#1A1D36] leading-tight mb-4"
              style={{
                fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif',
              }}
            >
              Be part of the{" "}
              <span className="italic font-normal text-[#5D64BA]">
                first chapter.
              </span>
            </h2>
            <p
              className="text-sm sm:text-base text-slate-500 leading-relaxed"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              The foundation is just beginning, and the people who stand with us
              now will shape everything that follows.
            </p>
          </div>

          {/* 3 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Give (Dark Navy Featured Card) */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#161942] text-white p-7 shadow-lg">
              <div>
                <h3
                  className="text-2xl font-medium mb-3"
                  style={{
                    fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif',
                  }}
                >
                  Give
                </h3>
                <p
                  className="text-sm text-slate-300 leading-relaxed mb-8"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  Every gift funds care that reaches real people. Make a secure
                  online donation today to support our community health
                  programmes.
                </p>
              </div>
              <Link
                href="/donate"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-full bg-white text-[#161942] hover:bg-slate-100 text-xs font-semibold transition-colors"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                <span>Donate now</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Card 2: Volunteer */}
            <div className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/80 p-7 shadow-sm hover:border-[#5D64BA]/30 hover:shadow-md transition-all">
              <div>
                <h3
                  className="text-2xl font-medium text-[#1A1D36] mb-3"
                  style={{
                    fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif',
                  }}
                >
                  Volunteer
                </h3>
                <p
                  className="text-sm text-slate-500 leading-relaxed mb-8"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  Nurses, health professionals, educators and big-hearted
                  helpers: lend your time and skills to our outreach.
                </p>
              </div>
              <Link
                href="/get-involved"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-full border border-slate-200 text-[#1A1D36] hover:border-[#5D64BA] hover:text-[#5D64BA] text-xs font-semibold transition-colors"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                <span>Volunteer with us</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Card 3: Partner */}
            <div className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/80 p-7 shadow-sm hover:border-[#5D64BA]/30 hover:shadow-md transition-all">
              <div>
                <h3
                  className="text-2xl font-medium text-[#1A1D36] mb-3"
                  style={{
                    fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif',
                  }}
                >
                  Partner
                </h3>
                <p
                  className="text-sm text-slate-500 leading-relaxed mb-8"
                  style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                >
                  Organisations, hospitals and sponsors: let&apos;s build
                  lasting programmes together and multiply our impact.
                </p>
              </div>
              <Link
                href="/partnership"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-full border border-slate-200 text-[#1A1D36] hover:border-[#5D64BA] hover:text-[#5D64BA] text-xs font-semibold transition-colors"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                <span>Start a partnership</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Card Section */}
      <section className="pb-20" id="contact">
        <div className="max-w-5xl mx-auto ">
          <div className="md:rounded-3xl bg-[#EEF0FA] px-6 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Left Text */}
            <div className="max-w-md">
              <span
                className="text-[#5D64BA] text-xs font-bold uppercase tracking-widest block mb-2"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Contact
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#1A1D36] mb-3"
                style={{
                  fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif',
                }}
              >
                Let&apos;s talk.
              </h2>
              <p
                className="text-sm text-slate-500 leading-relaxed"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                Whether you want to give, volunteer, partner or simply learn
                more, we&apos;d love to hear from you.
              </p>
            </div>

            {/* Right Email Card & Mailing List */}
            <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto">
              <a
                href="mailto:hello@thechinelombadughafoundation.com"
                className="flex items-center gap-3.5 bg-white rounded-2xl px-4 py-3.5 shadow-sm border border-slate-200/70 hover:border-[#5D64BA]/40 transition-colors w-full md:w-auto"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#5D64BA] text-white shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <div className="text-left">
                  <span
                    className="block text-[0.7rem] text-slate-400 font-medium"
                    style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                  >
                    Email us
                  </span>
                  <span
                    className="block text-xs sm:text-sm font-semibold text-[#1A1D36] break-all"
                    style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                  >
                    hello@thechinelombadughafoundation.com
                  </span>
                </div>
              </a>

              <Link
                href="/contact"
                className="text-xs font-semibold text-[#5D64BA] hover:underline inline-flex items-center gap-1 pr-1"
                style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
              >
                <span>Send us a message</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
