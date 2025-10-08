// src/components/SearchBar.tsx
"use client";

import { useEffect, useState, useRef, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type SearchBarProps = {
  className?: string;
  autoFocus?: boolean;
};

export default function SearchBar({ className = "", autoFocus }: SearchBarProps) {
  const router = useRouter();
  const sp = useSearchParams();

  const initialQ = (sp.get("q") || "").trim();
  const [q, setQ] = useState(initialQ);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // keep in sync when URL changes (back/forward)
  useEffect(() => setQ(initialQ), [initialQ]);

  const go = () => {
    const term = q.trim();
    if (term) router.push(`/?q=${encodeURIComponent(term)}`);
    else router.push("/");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    go();
  };

  return (
    <form onSubmit={onSubmit} className={`relative w-full ${className}`} role="search">
      <input
        ref={inputRef}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search products..."
        autoFocus={autoFocus}
        aria-label="Search products"
        className="w-full rounded-full border border-gray-200 bg-gray-100 pl-10 pr-10 py-2
                   focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* left icon */}
      <svg
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
        viewBox="0 0 24 24" stroke="currentColor" fill="none" aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-5-5m2-5a7 7 0 10-14 0 7 7 0 0014 0z" />
      </svg>

      {/* clear button (right) */}
      {q && (
        <button
          type="button"
          onClick={() => { setQ(""); inputRef.current?.focus(); }}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center
                     rounded-full text-gray-500 hover:bg-gray-200"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" stroke="currentColor" fill="none" aria-hidden="true">
            <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      )}
    </form>
  );
}
