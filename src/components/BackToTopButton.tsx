"use client";

import { useEffect, useState } from "react";

export default function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onClick = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={onClick}
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-[60] rounded-full border-2 border-indigo-200 bg-white/90 backdrop-blur p-3 text-indigo-600 shadow-lg transition-all
        ${show ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-4"}`}
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
