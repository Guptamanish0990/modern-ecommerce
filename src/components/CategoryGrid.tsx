"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Category = {
  name: string;
  slug: string;
  count: number;
  sampleImage: string;
};

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  const [q, setQ] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "count">("name");
  const [minCount, setMinCount] = useState(0);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = categories;

    if (term) {
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(term) ||
          c.slug.toLowerCase().includes(term)
      );
    }
    if (minCount > 0) {
      list = list.filter((c) => c.count >= minCount);
    }
    if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else list = [...list].sort((a, b) => b.count - a.count);

    return list;
  }, [categories, q, sortBy, minCount]);

  return (
    <>
      {/* Controls */}
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <div className="relative sm:col-span-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search categories…"
            className="w-full rounded-xl border border-gray-300 bg-white px-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <svg
            className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <label className="text-sm text-gray-600">Sort</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded-xl border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="name">Name (A–Z)</option>
            <option value="count">Most items</option>
          </select>

          <label className="text-sm text-gray-600">Min items</label>
          <input
            type="number"
            min={0}
            value={minCount}
            onChange={(e) => setMinCount(Number(e.target.value) || 0)}
            className="w-20 rounded-xl border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <Link
            key={c.slug}
            href={`/categories/${c.slug}`}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            aria-label={`Browse ${c.name} (${c.count} items)`}
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={c.sampleImage}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "https://placehold.co/800x450/EEF2FF/3730A3?text=LuxStore";
                }}
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-800 shadow">
                {c.count.toLocaleString()} items
              </span>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            <div className="flex items-center justify-between p-4">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{c.name}</h2>
                <p className="text-xs text-gray-500">@{c.slug}</p>
              </div>
              <span className="text-indigo-600 font-medium">
                Browse <span aria-hidden>→</span>
              </span>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
            No categories match “{q}”.
          </div>
        )}
      </div>
    </>
  );
}
