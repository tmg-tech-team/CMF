import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import Image from "next/image";
export function Footer() {
  return (
    <footer className="w-full bg-[#14173D] text-slate-300 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Description */}
          <div className="md:col-span-5">
            <div className="mb-4">
              <Image src='/logo.png' alt="Logo" width={150} height={150} />
                      
            </div>
            <p
              className="text-xs text-slate-400 leading-relaxed max-w-xs"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              The Chinelo Mbadugha Foundation brings compassionate care, health
              education and lasting support to individuals, families and
              communities. Care. Empower. Transform lives.
            </p>
          </div>

          {/* Col 2: Explore */}
          <div className="md:col-span-3">
            <h4
              className="text-[0.7rem] font-bold uppercase tracking-widest text-slate-400 mb-4"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Explore
            </h4>
            <ul
              className="space-y-2.5 text-xs"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              
              <li>
                <Link
                  href="/partnership"
                  className="hover:text-white transition-colors"
                >
                  Partnership
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved"
                  className="hover:text-white transition-colors"
                >
                  Get Involved
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Reach Us */}
          <div className="md:col-span-4">
            <h4
              className="text-[0.7rem] font-bold uppercase tracking-widest text-slate-400 mb-4"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Reach Us
            </h4>
            <a
              href="mailto:hello@thechinelombadughafoundation.com"
              className="block text-xs text-slate-200 hover:text-white transition-colors mb-5 break-all"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              hello@thechinelombadughafoundation.com
            </a>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#5D64BA] hover:bg-[#4E54A4] text-white text-xs font-semibold transition-colors shadow-sm"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Donate
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-[0.7rem] text-slate-400"
          style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
        >
          <p>
            &copy; 2026 The Chinelo Mbadugha Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
