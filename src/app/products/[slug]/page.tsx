import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";
import ImageGallery from "@/components/ImageGallery";
import RatingStars from "@/components/RatingStars";
import AddToCartButton from "@/components/AddToCartButton";
import WishlistToggle from "@/components/WishlistToggle";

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

// Next 15+ — params must be awaited
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = (products as Product[]).find((x) => x.slug === slug);
  return {
    title: p ? `${p.name} – LuxStore` : "Product – LuxStore",
    description: p ? `${p.name} in ${p.category}` : undefined,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const all = products as Product[];
  const p = all.find((x) => x.slug === slug);
  if (!p) return notFound();

  // Display in INR (match your homepage)
  const INR = (n: number) => `₹${Math.round(n * 83).toLocaleString("en-IN")}`;

  // Related products from same category
  const related = all
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <main className="mx-auto max-w-6xl p-4 lg:p-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <ImageGallery images={p.gallery?.length ? p.gallery : [p.image]} />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{p.name}</h1>

          <div className="flex items-center gap-2">
            <RatingStars value={p.rating} />
            <span className="text-gray-600">({p.reviews} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-indigo-600">{INR(p.price)}</span>
            {p.originalPrice && (
              <span className="text-xl text-gray-400 line-through">
                {INR(p.originalPrice)}
              </span>
            )}
          </div>

          <p className="text-gray-600">
            Premium quality, attention to detail, and built to last. Perfect for
            shoppers who appreciate great design and performance.
          </p>

          <div className="flex gap-3">
            <AddToCartButton
              id={p.id}
              name={p.name}
              price={Math.round(p.price * 83)}
              image={p.image}
            />
            {/* Ensure this file exists as shown earlier */}
            <WishlistToggle productId={p.id} />
          </div>

          <div className="pt-2">
            <Link
              href={`/categories/${encodeURIComponent(
                p.category.toLowerCase().replace(/\s+/g, "-")
              )}`}
              className="text-indigo-600 hover:underline"
            >
              See more in {p.category}
            </Link>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Related products</h2>
            <Link
              href={`/categories/${encodeURIComponent(
                p.category.toLowerCase().replace(/\s+/g, "-")
              )}`}
              className="text-indigo-600 hover:underline"
            >
              View all {p.category}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r, i) => (
              <ProductCard
                key={`${r.id}-${i}`} // safe if IDs in data ever repeat
                product={{
                  ...r,
                  price: Math.round(r.price * 83),
                  originalPrice: r.originalPrice
                    ? Math.round(r.originalPrice * 83)
                    : undefined,
                }}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
