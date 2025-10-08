import products from "@/data/products.json";
import CategoryGrid from "@/components/CategoryGrid";

// Minimal product type
type Product = {
  id: number;
  name: string;
  category: string;
  image: string;
  slug: string;
};

const toSlug = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const metadata = {
  title: "Categories – LuxStore",
  description: "Browse products by category",
};

export default async function CategoriesPage() {
  // Group by category → keep first product's image as sample
  const byCat = new Map<string, { slug: string; count: number; sampleImage: string }>();

  (products as Product[]).forEach((p) => {
    const prev = byCat.get(p.category);
    if (prev) prev.count += 1;
    else
      byCat.set(p.category, {
        slug: toSlug(p.category),
        count: 1,
        sampleImage: p.image,
      });
  });

  const categories = Array.from(byCat.entries())
    .map(([name, info]) => ({ name, ...info }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-gray-600">Browse our catalog by category</p>
        </div>

        {/* Client-side search & sort for a snappy feel */}
        <CategoryGrid categories={categories} />
      </div>
    </main>
  );
}
