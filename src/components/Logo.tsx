// src/components/Logo.tsx
import * as React from "react";

type LogoProps = {
  /** Show the “LuxStore” wordmark next to the icon */
  withText?: boolean;
  /** Tailwind classes for the icon */
  className?: string;
  /** Tailwind classes for the wordmark */
  wordmarkClassName?: string;
};

export default function Logo({
  withText = false,
  className = "h-7 w-7",
  wordmarkClassName = "text-xl sm:text-2xl font-extrabold leading-none",
}: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2">
      {/* Icon */}
      <svg
        viewBox="0 0 48 48"
        className={className}
        aria-hidden="true"
        role="img"
      >
        <defs>
          <linearGradient id="lux-g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        <rect
          x="2.5"
          y="2.5"
          width="43"
          height="43"
          rx="10"
          fill="url(#lux-g)"
          stroke="currentColor"
          strokeOpacity="0.06"
        />
        {/* stylized “L” */}
        <path
          d="M17 14v18h14"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wordmark */}
      {withText && (
        <span className={wordmarkClassName}>
          Lux
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Store
          </span>
        </span>
      )}
    </span>
  );
}
