"use client";

import React, { useState, useRef, useEffect } from "react";

interface DropdownProps {
  id: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  fontStyle?: React.CSSProperties;
}

export default function Dropdown({ id, value, onChange, options, fontStyle }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full" id={id}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#1A1D36] focus:outline-none focus:border-[#5D64BA] bg-white text-left"
        style={fontStyle}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{value}</span>
        <svg
          className={`w-4 h-4 text-slate-400 shrink-0 ml-2 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown list */}
      {open && (
        <ul
          role="listbox"
          className="absolute z-50 mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden py-1"
        >
          {options.map((opt) => (
            <li
              key={opt}
              role="option"
              aria-selected={opt === value}
              onClick={() => { onChange(opt); setOpen(false); }}
              className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${
                opt === value
                  ? "bg-[#EEF0FA] text-[#5D64BA] font-semibold"
                  : "text-[#1A1D36] hover:bg-slate-50"
              }`}
              style={fontStyle}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
