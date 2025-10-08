import { notFound } from "next/navigation";
import Link from "next/link";
import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";

type Product = {
  id: number;
  slug: string;
  name: string;
  price: number;           // USD in data; your ProductCard converts to INR
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  category: string;
  image: string;
  badge?: string;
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

const brandOf = (p: Product) =>
  BRAND_BY_CATEGORY[p.category?.toLowerCase?.() || ""] || "LuxStore";

export function generateStaticParams() {
  const set = new Set(
    (products as Product[]).map((p) => toSlug(brandOf(p)))
  );
  return Array.from(set).map((brand) => ({ brand }));
}

// Next 15: params is Promise
export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand } = await params;
  const readable =
    (products as Product[])
      .map((p) => brandOf(p))
      .find((b) => toSlug(b) === brand) || "Brand";

  return {
    title: `${readable} – LuxStore`,
    description: `Products by ${readable}`,
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand } = await params;

  const all = products as Product[];
  const items = all.filter((p) => toSlug(brandOf(p)) === brand);

  if (items.length === 0) return notFound();

  const displayName = brandOf(items[0]);

  // de-dupe by slug|id to avoid duplicate cards
  const seen = new Set<string>();
  const unique = items.filter((p) => {
    const key = `${p.slug}|${p.id}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{displayName}</h1>
            <p className="text-gray-600">{unique.length} products</p>
          </div>
          <Link href="/brands" className="rounded-lg border px-4 py-2 hover:bg-gray-50">
            ← All Brands
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {unique.map((p, i) => (
            <ProductCard key={`${p.slug}-${p.id}-${i}`} product={p} />
          ))}
        </div>
      </div>
    </main>
  );
}
