// src/components/ProductCard.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useAuth } from "@/store/auth";

type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;            // INR already (coming from page.tsx)
  originalPrice?: number;   // INR already
  rating?: number;
  reviews?: number;
  category?: string;
  image: string;
  badge?: string;
};

const INR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(n));

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const wishIds = useWishlistStore((s) => s.items);
  const addWish = useWishlistStore((s) => s.addItem);
  const removeWish = useWishlistStore((s) => s.removeItem);
  const user = useAuth((s) => s.user);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const wished = mounted && wishIds.includes(product.id);

  const originalINR = useMemo(
    () => (product.originalPrice ? INR(product.originalPrice) : undefined),
    [product.originalPrice]
  );

  const handleWishlistToggle = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!user) {
      const next = typeof window !== "undefined" ? window.location.pathname : "/";
      router.push(`/account/login?next=${encodeURIComponent(next)}`);
      return;
    }
    wished ? removeWish(product.id) : addWish(product.id);
  };

  const handleAddToCart = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!user) {
      const next = typeof window !== "undefined" ? window.location.pathname : "/";
      router.push(`/account/login?next=${encodeURIComponent(next)}`);
      return;
    }
    addItem({
      id: product.id,
      name: product.name,
      price: Math.round(product.price), // cart stores INR
      image: product.image || "",
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow hover:shadow-lg transition">
      {product.badge && (
        <span className="absolute left-2 top-2 z-10 rounded-full bg-indigo-600/90 px-2 py-0.5 text-[11px] font-medium text-white">
          {product.badge}
        </span>
      )}

      <Link href={`/products/${product.slug}`} className="block relative">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transform transition duration-300 group-hover:scale-105 product-media"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "https://placehold.co/600x450/EEF2FF/3730A3?text=LuxStore";
            }}
          />
        </div>

        <button
          onClick={handleWishlistToggle}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 z-10 rounded-full bg-white/90 backdrop-blur p-2 shadow hover:bg-white transition"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <div className="pointer-events-none absolute inset-x-2 bottom-2 hidden gap-2 opacity-0 sm:flex sm:group-hover:opacity-100 transition">
          <button
            onClick={handleAddToCart}
            className="pointer-events-auto flex-1 rounded-xl bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Add to cart
          </button>
          <span className="pointer-events-auto rounded-xl bg-white/90 px-3 py-2 text-sm font-medium text-gray-700 shadow">
            View
          </span>
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="line-clamp-2 text-base font-semibold text-gray-900">{product.name}</h3>
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-indigo-600">
            {INR(product.price)}
          </span>
          {originalINR && (
            <span className="text-sm text-gray-400 line-through">{originalINR}</span>
          )}
        </div>

        {(product.rating ?? product.reviews) && (
          <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
            <svg className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {typeof product.rating === "number" && (
              <span className="tabular-nums">{product.rating.toFixed(1)}</span>
            )}
            {typeof product.reviews === "number" && (
              <>
                <span>·</span>
                <span className="tabular-nums">{product.reviews.toLocaleString()}</span>
                <span>reviews</span>
              </>
            )}
          </div>
        )}

        <div className="mt-3 flex items-center gap-2 sm:hidden">
          <button
            onClick={handleAddToCart}
            className="rounded-lg bg-indigo-600 text-white px-3 py-1.5 text-sm hover:bg-indigo-700"
          >
            Add to cart
          </button>
          <button
            onClick={handleWishlistToggle}
            className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
          >
            {wished ? "Wishlisted" : "Wishlist"}
          </button>
        </div>
      </div>
    </div>
  );
}
