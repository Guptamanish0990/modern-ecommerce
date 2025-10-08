import { notFound } from "next/navigation";
import products from "@/data/products.json";
import CategoryProducts from "../../../components/CategoryProducts";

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

const toSlug = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function generateStaticParams() {
  const slugs = Array.from(new Set((products as Product[]).map((p) => toSlug(p.category))));
  return slugs.map((cat) => ({ cat }));
}

// Next 15: params is Promise
export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const categoryName =
    (products as Product[]).find((p) => toSlug(p.category) === cat)?.category ?? "Category";
  return {
    title: `${categoryName} – LuxStore`,
    description: `Products in ${categoryName}`,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;

  const all = products as Product[];
  const categoryName = all.find((p) => toSlug(p.category) === cat)?.category;
  if (!categoryName) return notFound();

  // Filter & de-dupe (slug|id) to avoid duplicate cards
  const raw = all.filter((p) => toSlug(p.category) === cat);
  const seen = new Set<string>();
  const items = raw.filter((p) => {
    const key = `${p.slug}|${p.id}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">{categoryName}</h1>
          <p className="text-gray-600">{items.length} products</p>
        </div>

        {/* Client component handles sort/filter + INR conversion before passing to ProductCard */}
        <CategoryProducts items={items} />
      </div>
    </main>
  );
}
