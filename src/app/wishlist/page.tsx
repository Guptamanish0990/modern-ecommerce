// src/app/wishlist/page.tsx
"use client";

import Link from "next/link";
import products from "@/data/products.json";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { useMemo } from "react";

type Product = {
  id: number;
  name: string;
  slug: string;
  price: number;           // USD in products.json
  originalPrice?: number;  // USD
  image: string;
  category?: string;
};

const INR = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function WishlistPage() {
  const wishlistIds = useWishlistStore((s) => s.items);
  const removeFromWishlist = useWishlistStore((s) => s.removeItem);
  const addToCart = useCartStore((s) => s.addItem);

  // Build a fast lookup and pick wishlist products (ignore stale ids)
  const byId = useMemo(() => {
    const map = new Map<number, Product>();
    (products as Product[]).forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  const wishlistProducts = wishlistIds
    .map((id) => byId.get(id))
    .filter(Boolean) as Product[];

  const handleAddToCart = (p: Product) => {
    // convert to INR for your UI/cart
    addToCart({
      id: p.id,
      name: p.name,
      price: Math.round(p.price * 83),
      image: p.image || "",
    });
    removeFromWishlist(p.id);
  };

  return (
    <main className="mx-auto max-w-7xl p-4 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Wishlist</h1>
          <p className="text-gray-600">{wishlistProducts.length} saved item(s)</p>
        </div>
        {wishlistProducts.length > 0 && (
          <Link
            href="/"
            className="rounded-xl border px-3 py-1.5 text-sm hover:bg-gray-50"
          >
            Continue shopping
          </Link>
        )}
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <div className="text-6xl mb-3">❤️</div>
          <h3 className="text-lg font-semibold mb-1">Your wishlist is empty</h3>
          <p className="text-gray-600 mb-6">Save items you love to find them later.</p>
          <Link
            href="/"
            className="inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700"
          >
            Start exploring
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistProducts.map((p, i) => {
            const priceINR = Math.round(p.price * 83);
            const originalINR = p.originalPrice ? Math.round(p.originalPrice * 83) : undefined;

            return (
              <div
                key={`${p.id}-${i}`}
                className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-20 w-20 rounded-lg object-cover flex-shrink-0"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "https://placehold.co/120x120/EEF2FF/3730A3?text=LS";
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-gray-900 line-clamp-2">{p.name}</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-semibold text-indigo-600">
                      {INR(priceINR)}
                    </span>
                    {originalINR && (
                      <span className="text-xs text-gray-400 line-through">
                        {INR(originalINR)}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => handleAddToCart(p)}
                      className="flex-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm text-white hover:bg-indigo-700"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => removeFromWishlist(p.id)}
                      className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
                      title="Remove"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
