// src/components/CategoryProducts.tsx
"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";

type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  gallery?: string[];
  badge?: string;
};

type SortKey = "featured" | "price-low" | "price-high" | "rating";

const INR = (n: number) => Math.round(n * 83);
const makeKey = (p: Product, i: number) =>
  `${p.slug ?? "no-slug"}-${p.id ?? "no-id"}-${i}`;

export default function CategoryProducts({ items }: { items: Product[] }) {
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [ratingMin, setRatingMin] = useState<number>(0);

  const list = useMemo(() => {
    let arr = items.filter((p) => p.rating >= ratingMin);

    switch (sortBy) {
      case "price-low":
        arr = [...arr].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        arr = [...arr].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        arr = [...arr].sort((a, b) => b.rating - a.rating);
        break;
      default:
        arr = [...arr]; // featured
    }

    // Send INR to cards to match the rest of the site
    return arr.map((p) => ({
      ...p,
      price: INR(p.price),
      originalPrice: p.originalPrice ? INR(p.originalPrice) : undefined,
    }));
  }, [items, sortBy, ratingMin]);

  return (
    <>
      {/* Controls */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Min rating</label>
          <select
            value={ratingMin}
            onChange={(e) => setRatingMin(Number(e.target.value))}
            className="rounded-xl border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value={0}>All</option>
            <option value={3}>3★ & up</option>
            <option value={4}>4★ & up</option>
            <option value={4.5}>4.5★ & up</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Sort</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="rounded-xl border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <ProductCard key={makeKey(p, i)} product={p} />
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
          No products match your filters.
        </div>
      )}
    </>
  );
}
