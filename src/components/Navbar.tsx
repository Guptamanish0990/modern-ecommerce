// src/components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useAuth } from "@/store/auth"; // safe-optional
import CartDrawer from "./CartDrawer";
import WishlistDrawer from "./WishlistDrawer";
import ProfileMenu from "./ProfileMenu";
import MobileNav from "./MobileNav";
import SearchBar from "./SearchBar";
import Logo from "./Logo";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const totalItems = useCartStore((s) => s.getTotalItems());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const user = useAuth?.((s: any) => s.user) ?? null;

  useEffect(() => setMounted(true), []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center gap-2">
            {/* Left: burger + logo + desktop links */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                className="lg:hidden rounded-lg p-2 hover:bg-gray-100"
                aria-label="Open menu"
                onClick={() => setNavOpen(true)}
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" stroke="currentColor" fill="none">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <Link href="/" className="flex items-center gap-2" aria-label="LuxStore home">
                <Logo />
              </Link>

              <nav className="ml-2 hidden lg:flex items-center gap-6">
                <Link href="/" className="text-gray-700 hover:text-indigo-600 transition-colors">Home</Link>
                <Link href="/categories" className="text-gray-700 hover:text-indigo-600 transition-colors">Categories</Link>
                <Link href="/brands" className="text-gray-700 hover:text-indigo-600 transition-colors">Brands</Link>
              </nav>
            </div>

            {/* Middle: Search (desktop only) */}
            <div className="mx-2 hidden sm:flex flex-1 min-w-0 max-w-lg">
              <SearchBar />
            </div>

            {/* RIGHT GROUP — ml-auto pushes this block to the far right */}
            <div className="ml-auto flex items-center gap-1 sm:gap-2 shrink-0">
              {/* Mobile search toggle (kept inside the right group) */}
              <button
                className="sm:hidden rounded-lg p-2 hover:bg-gray-100"
                aria-label="Open search"
                onClick={() => setMobileSearchOpen(true)}
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" stroke="currentColor" fill="none">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 10-14 0 7 7 0 0014 0z"/>
                </svg>
              </button>

              {/* Wishlist */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative rounded-lg p-2 text-gray-600 hover:text-rose-600"
                aria-label="Wishlist"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
                {mounted && wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] leading-none text-white">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative rounded-lg p-2 text-gray-600 hover:text-indigo-600"
                aria-label="Cart"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                {mounted && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-indigo-600 text-[10px] leading-none text-white">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Auth */}
              {!user ? (
                <Link
                  href="/account/login"
                  className="inline-flex items-center rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 sm:text-sm"
                >
                  Sign In
                </Link>
              ) : (
                <ProfileMenu />
              )}
            </div>
          </div>
        </div>

        {/* MOBILE STICKY SEARCH ROW */}
        {mobileSearchOpen && (
          <div className="sm:hidden sticky top-16 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
            <div className="mx-auto max-w-7xl px-3 py-2 flex items-center gap-2">
              <button
                className="rounded-lg p-2 hover:bg-gray-100"
                aria-label="Close search"
                onClick={() => setMobileSearchOpen(false)}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" stroke="currentColor" fill="none">
                  <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
              <div className="flex-1 min-w-0">
                {/* SearchBar component should accept autoFocus?: boolean */}
                <SearchBar autoFocus />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Drawers */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />

      {/* Mobile menu drawer */}
      <MobileNav
        open={navOpen}
        onClose={() => setNavOpen(false)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />
    </>
  );
}
