import React from "react";

interface LogoProps {
  variant?: "light" | "colored";
  showText?: boolean;
  className?: string;
}

export function Logo({
  variant = "colored",
  showText = true,
  className = "",
}: LogoProps) {
  const isColored = variant === "colored";
  const primaryColor = isColored ? "#5258BA" : "#ffffff";
  const accentColor = isColored ? "#5258BA" : "#A5B4FC";
  const textColor = isColored ? "#161938" : "#ffffff";
  const subtextColor = isColored ? "#5258BA" : "#C7D2FE";

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* CMF Heart & Cross Emblem */}
      <svg
        className="h-9 w-auto shrink-0 transition-transform duration-300 hover:scale-105"
        viewBox="0 0 160 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Letter C */}
        <path
          d="M48 30C42 22 30 20 22 28C13 37 13 63 22 72C30 80 42 78 48 70"
          stroke={primaryColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Heart shape */}
        <path
          d="M80 82C80 82 55 60 55 42C55 30 65 24 74 27C77 28 79 30 80 32C81 30 83 28 86 27C95 24 105 30 105 42C105 60 80 82 80 82Z"
          stroke={primaryColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Medical Cross inside Heart */}
        <path
          d="M80 44V56M74 50H86"
          stroke={accentColor}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* ECG pulse line through the center */}
        <path
          d="M60 50H70L73 45L77 55L80 48L83 52L87 50H100"
          stroke={accentColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Letter F */}
        <path
          d="M112 25H138M112 48H132M112 25V75"
          stroke={primaryColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span
            className="text-[0.625rem] font-sans font-bold tracking-[0.3em] uppercase"
            style={{ color: subtextColor }}
          >
            THE
          </span>
          <span
            className="font-serif text-lg sm:text-xl font-medium tracking-tight leading-tight"
            style={{ color: textColor }}
          >
            Chinelo Mbadugha Foundation
          </span>
        </div>
      )}
    </div>
  );
}
