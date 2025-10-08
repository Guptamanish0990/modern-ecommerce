import Link from "next/link";
import products from "@/data/products.json";
import SafeImage from "@/components/SafeImage"; // ⬅️ use client image

type Product = {
  id: number;
  name: string;
  category: string;
  image: string;
  slug: string;
};

const BRAND_BY_CATEGORY: Record<string, string> = {
  fashion: "LuxWear",
  electronics: "VoltX",
  home: "HomeEase",
  sports: "ProMotion",
  beauty: "GlowUp",
};

const toSlug = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const metadata = {
  title: "Brands – LuxStore",
  description: "Shop by brands at LuxStore",
};

export default async function BrandsPage() {
  const byBrand = new Map<string, { slug: string; count: number; sampleImage: string }>();

  (products as Product[]).forEach((p) => {
    const brandName = BRAND_BY_CATEGORY[p.category?.toLowerCase?.() || ""] || "LuxStore";
    const prev = byBrand.get(brandName);
    if (prev) prev.count += 1;
    else
      byBrand.set(brandName, {
        slug: toSlug(brandName),
        count: 1,
        sampleImage: p.image,
      });
  });

  const brands = Array.from(byBrand.entries())
    .map(([name, info]) => ({ name, ...info }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Brands</h1>
          <p className="text-gray-600">{brands.length} brand(s)</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((b) => (
            <Link
              key={b.slug}
              href={`/brands/${b.slug}`}
              className="group overflow-hidden rounded-2xl bg-white shadow hover:shadow-lg transition"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={b.sampleImage}
                  alt={b.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <h2 className="text-lg font-semibold">{b.name}</h2>
                  <p className="text-sm text-gray-600">{b.count} items</p>
                </div>
                <span className="text-indigo-600 font-medium">Shop →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
