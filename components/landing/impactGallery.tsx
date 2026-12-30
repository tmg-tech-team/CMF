"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface Slide {
  id: number;
  image: string;
  tag: string;
  title: string;
  subtitle: string;
}

const outreachSlides: Slide[] = [
  {
    id: 1,
    image: "/img.jpg",
    tag: "Outreach",
    title: "Community Health Screenings",
    subtitle: "Bringing blood pressure, glucose, and vital health checks directly to underserved neighbourhoods",
  },
  {
    id: 2,
    image: "/img.jpg",
    tag: "Prevention",
    title: "Public Health & Hygiene Awareness",
    subtitle: "Practical guidance on disease prevention, hygiene, nutrition, and knowing when to seek medical care",
  },
  {
    id: 3,
    image: "/img.jpg",
    tag: "Maternal & Child",
    title: "Maternal & Child Wellbeing",
    subtitle: "Supporting mothers, newborns, and young children through the most vulnerable seasons of life",
  },
  {
    id: 4,
    image: "/img.jpg",
    tag: "Bedside Care",
    title: "Nurse-Led Compassionate Care",
    subtitle: "Carrying the skill, dignity, and heart of nursing beyond clinic walls and into communities",
  },
  {
    id: 5,
    image: "/img.jpg",
    tag: "Family Relief",
    title: "Support for Vulnerable Families",
    subtitle: "Standing alongside families facing illness or hardship with care, guidance, and practical help",
  },
  {
    id: 6,
    image: "/img.jpg",
    tag: "Nursing Outreach",
    title: "Grassroots Nursing & Volunteers",
    subtitle: "Mobilising nurses and health professionals to reach people who are too often overlooked",
  },
];

export default function ImpactGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  // Responsive visible count: 4 on desktop, 2 on tablet, 1 on mobile
  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(4);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxIndex = Math.max(0, outreachSlides.length - visibleCount);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goToSlide = (idx: number) => {
    const target = Math.min(idx, maxIndex);
    setActiveIndex(target);
  };

  return (
    <section className="py-10 sm:py-20 bg-[#FBFBFE] border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-4">

        {/* Section Header with Left Label and Right Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span
              className="text-[#5D64BA] text-xs font-bold uppercase tracking-widest block mb-2"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Field Impact &amp; Community Outreach
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#1A1D36] tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", Garamond, Georgia, serif' }}
            >
              Evidence of Our Work Across Communities
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-semibold text-slate-500"
              style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
            >
              Showing {activeIndex + 1}–{Math.min(activeIndex + visibleCount, outreachSlides.length)} of {outreachSlides.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous outreach images"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#5D64BA] hover:border-[#5D64BA] hover:text-white text-[#1A1D36] shadow-sm flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next outreach images"
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#5D64BA] hover:border-[#5D64BA] hover:text-white text-[#1A1D36] shadow-sm flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* 4-Item Sliding Grid Track */}
        <div className="relative overflow-hidden -mx-2 sm:-mx-2.5">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translateX(-${activeIndex * (100 / visibleCount)}%)`,
            }}
          >
            {outreachSlides.map((slide) => (
              <div
                key={slide.id}
                className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2 sm:px-2.5"
              >
                <div className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:border-[#5D64BA]/30 hover:shadow-lg hover:shadow-[#5D64BA]/10 transition-all duration-300 flex flex-col h-full">
                  {/* Image container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover object-center transition-transform duration-500 "
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <span
                      className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#5D64BA] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm"
                      style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                    >
                      {slide.tag}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-white">
                    <div>
                      <h3
                        className="text-sm sm:text-base font-bold text-[#1A1D36] leading-snug group-hover:text-[#5D64BA] transition-colors"
                        style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                      >
                        {slide.title}
                      </h3>
                      <p
                        className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2"
                        style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
                      >
                        {slide.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Small Thumbnail Pagination */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-2">
            {outreachSlides.map((slide, idx) => {
              const isVisibleInWindow = idx >= activeIndex && idx < activeIndex + visibleCount;
              const isLead = idx === activeIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to ${slide.title}`}
                  className={`relative w-10 h-6 md:w-12 md:h-8 sm:w-14 sm:h-9 rounded-md overflow-hidden transition-all duration-200 cursor-pointer ${
                    isLead
                      ? "ring-2 ring-[#5D64BA] ring-offset-2 scale-105 opacity-100 shadow-md"
                      : isVisibleInWindow
                      ? "ring-1 ring-[#5D64BA]/50 opacity-80"
                      : "opacity-40 hover:opacity-85 border border-slate-300"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover object-center"
                    sizes="56px"
                  />
                </button>
              );
            })}
          </div>
          <span
            className="text-[11px] text-slate-400 font-medium tracking-wide"
            style={{ fontFamily: '"Manrope", ui-sans-serif, sans-serif' }}
          >
            Click thumbnail or arrows to view more outreaches
          </span>
        </div>

      </div>
    </section>
  );
}
