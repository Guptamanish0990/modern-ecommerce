// src/app/page.tsx
"use client";

import {
  useMemo,
  useRef,
  useEffect,
  useState,
  useCallback,
  type ElementType,
  type ReactNode,
} from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import FiltersSidebar from "@/components/FiltersSidebar";
import FiltersDrawer from "@/components/FiltersDrawer";
import productsData from "@/data/products.json";

/* ------------------------- tiny Reveal (scroll-in) ------------------------- */
function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      el.classList.add("is-inview");
      return;
    }

    if (el.classList.contains("is-inview")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const d = Number((el as HTMLElement).dataset.revealDelay || 0);
            const t = setTimeout(() => el.classList.add("is-inview"), d);
            io.unobserve(el);
            return () => clearTimeout(t);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref as any} data-reveal-delay={delay} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}

/* ------------------------------- types ------------------------------- */
interface Product {
  id: number;
  slug: string;
  name: string;
  price: number;           // INR (after conversion below)
  originalPrice?: number;  // INR (after conversion below)
  rating: number;
  reviews: number;
  category: string;
  image: string;
  gallery: string[];
  badge?: string;
}

/* ----------------------------- page ----------------------------- */
export default function HomePage() {
  const router = useRouter();
  const sp = useSearchParams();
  const q = (sp.get("q") || "").trim().toLowerCase();

  // Filters
  const [priceRange, setPriceRange] = useState(200_000);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("featured");

  // “More products” section
  const [showMore, setShowMore] = useState(false);

  // ---- currency conversion + optional “cheaper” display ----
  const USD_TO_INR = 83;       // update if you want
  const DISPLAY_SCALE = 0.60;  // 40% cheaper look (set to 1 for real price)

  // Convert ONCE: USD → INR (and apply optional scale)
  const baseProducts: Product[] = useMemo(
    () =>
      (productsData as any[]).map((p) => {
        const priceINR = Math.round(p.price * USD_TO_INR * DISPLAY_SCALE);
        const origINR = p.originalPrice
          ? Math.round(p.originalPrice * USD_TO_INR * DISPLAY_SCALE)
          : undefined;

        // ensure originalPrice is above price (for strike-through)
        const fixedOrig =
          typeof origINR === "number" && origINR <= priceINR
            ? Math.round(priceINR * 1.15)
            : origINR;

        return {
          ...p,
          price: priceINR,
          originalPrice: fixedOrig,
        } as Product;
      }),
    []
  );

  // Derived list (filter + search + sort + de-dupe)
  const filteredProducts = useMemo(() => {
    let list = baseProducts.filter((p) => p.price <= priceRange);

    if (q) {
      list = list.filter((p) => {
        const hay = `${p.name} ${p.category} ${p.slug}`.toLowerCase();
        return hay.includes(q);
      });
    }

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedRating !== null) {
      list = list.filter((p) => p.rating >= selectedRating);
    }

    switch (sortBy) {
      case "price-low":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    // de-dupe by slug (fallback id)
    return Array.from(new Map(list.map((p) => [p.slug || String(p.id), p])).values());
  }, [baseProducts, priceRange, selectedCategories, selectedRating, sortBy, q]);

  // Split → Top 20 + rest
  const topTwenty = filteredProducts.slice(0, 20);
  const rest = filteredProducts.slice(20);

  const clearAll = useCallback(() => {
    setPriceRange(200_000);
    setSelectedCategories([]);
    setSelectedRating(null);
    setSortBy("featured");
    setShowMore(false);
    if (q) router.push("/");
  }, [q, router]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <a
        href="#products"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-1"
      >
        Skip to products
      </a>

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Filters */}
          <div className="lg:hidden">
            <FiltersDrawer
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedRating={selectedRating}
              setSelectedRating={setSelectedRating}
              onClear={clearAll}
            />
          </div>

          <div className="hidden lg:block w-[18rem] shrink-0">
            <FiltersSidebar
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedRating={selectedRating}
              setSelectedRating={setSelectedRating}
              onClear={clearAll}
            />
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Hero */}
            <Reveal>
              <section className="relative overflow-hidden rounded-2xl bg-white/70 p-6 sm:p-10 shadow-sm ring-1 ring-gray-100">
                <div className="pointer-events-none absolute -top-24 -right-24 size-[300px] hero-blob" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 size-[260px] hero-blob delay-300" />

                <div className="relative">
                  <p className="text-sm font-medium text-indigo-600">New this week</p>
                  <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Discover{" "}
                    <span className="lux-animate-gradient bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      premium products
                    </span>{" "}
                    you’ll love
                  </h1>
                  <p className="mt-2 max-w-2xl text-gray-600">
                    Hand-picked items with great design and performance.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <a
                      href="#top20"
                      className="rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 lux-shine"
                    >
                      Shop now
                    </a>
                    <a href="/categories" className="rounded-xl border px-4 py-2 hover:bg-gray-50">
                      Browse categories
                    </a>
                  </div>
                </div>
              </section>
            </Reveal>

            {/* Search chip (if q exists) */}
            {q && (
              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">
                  Results for “{q}”
                </span>
                <button
                  onClick={() => router.push("/")}
                  className="text-sm text-gray-600 hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}

            {/* Sticky sort (mobile) */}
            <div className="mt-4 mb-2 lg:hidden sticky top-[60px] z-10">
              <div className="rounded-xl border bg-white/80 backdrop-blur px-3 py-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Showing {Math.min(20, filteredProducts.length)} of {filteredProducts.length}
                </span>
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Header + sort (desktop) */}
            <Reveal delay={80} className="mt-6 mb-6 hidden lg:flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Premium Products</h2>
                <p className="text-gray-600">
                  Showing {topTwenty.length} of {filteredProducts.length}
                </p>
              </div>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </Reveal>

            {/* Top 20 */}
            <section id="top20" aria-labelledby="top20-heading">
              <Reveal>
                <h3 id="top20-heading" className="mb-3 text-lg font-semibold text-gray-900">
                  Top 20
                </h3>
              </Reveal>

              <div id="products" className="grid-products">
                {topTwenty.map((product, i) => (
                  <Reveal key={product.slug || `${product.id}-top-${i}`} delay={i * 35}>
                    <div className="card-raise">
                      <ProductCard product={product} />
                      <div className="mt-1 text-xs text-gray-500">{product.category}</div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* More products */}
            {rest.length > 0 && (
              <section className="mt-10" aria-labelledby="more-products-heading">
                <div className="flex items-center justify-between">
                  <Reveal>
                    <h3 id="more-products-heading" className="text-lg font-semibold text-gray-900">
                      More products
                    </h3>
                  </Reveal>

                  <button
                    onClick={() => setShowMore((s) => !s)}
                    className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
                    aria-expanded={showMore}
                    aria-controls="more-products-grid"
                  >
                    {showMore ? "Hide" : `Show more (${rest.length})`}
                  </button>
                </div>

                {showMore && (
                  <div id="more-products-grid" className="mt-4 grid-products">
                    {rest.map((product, i) => (
                      <Reveal key={product.slug || `${product.id}-more-${i}`} delay={i * 25}>
                        <div className="card-raise">
                          <ProductCard product={product} />
                          <div className="mt-1 text-xs text-gray-500">{product.category}</div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Empty state */}
            {filteredProducts.length === 0 && (
              <Reveal delay={60} className="py-14 text-center">
                <div className="mb-4 text-6xl">🔍</div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">No products found</h3>
                <p className="text-gray-600">Try adjusting your filters or search</p>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
