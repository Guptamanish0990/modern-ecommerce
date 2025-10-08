// src/components/MobileNav.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";

type Props = {
  open: boolean;
  onClose: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
};

export default function MobileNav({ open, onClose, onOpenCart, onOpenWishlist }: Props) {
  const [mounted, setMounted] = useState(false);

  // mark after first client paint
  useEffect(() => setMounted(true), []);

  // lock body scroll only while open (after mounted)
  useEffect(() => {
    if (!mounted || !open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [mounted, open]);

  // ⛔️ important: no portal until mounted & open → prevents hydration mismatch
  if (!mounted || !open) return null;

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[95] bg-black/40"
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        className="fixed inset-y-0 left-0 z-[100] w-[88vw] max-w-sm bg-white shadow-2xl
                   transition-transform duration-300 translate-x-0"
      >
        <div className="border-b px-4 py-3 flex items-center justify-between">
          <span className="font-semibold">Menu</span>
          <button onClick={onClose} aria-label="Close" className="p-2 rounded-lg hover:bg-gray-100">
            <svg className="h-5 w-5" viewBox="0 0 24 24" stroke="currentColor" fill="none">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <nav className="p-4 space-y-2">
          <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50" href="/" onClick={onClose}>
            Home
          </Link>
          <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50" href="/categories" onClick={onClose}>
            Categories
          </Link>
          <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50" href="/brands" onClick={onClose}>
            Brands
          </Link>

          <div className="pt-2" />
          <button
            className="w-full rounded-lg border px-3 py-2 text-left hover:bg-gray-50"
            onClick={() => { onClose(); onOpenWishlist(); }}
          >
            ❤️ Wishlist
          </button>
          <button
            className="w-full rounded-lg border px-3 py-2 text-left hover:bg-gray-50"
            onClick={() => { onClose(); onOpenCart(); }}
          >
            🛒 Cart
          </button>
        </nav>
      </aside>
    </>,
    document.body
  );
}
