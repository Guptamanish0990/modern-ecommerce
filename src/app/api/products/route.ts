import { NextResponse } from 'next/server';
import data from '@/data/products.json';
import type { Product } from '@/lib/types';

export function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get('q')?.toLowerCase() ?? '';
  const min = Number(url.searchParams.get('min') ?? 0);
  const max = Number(url.searchParams.get('max') ?? 1e9);
  const cats = url.searchParams.getAll('cat'); // ?cat=electronics&cat=fashion
  const rating = Number(url.searchParams.get('rating') ?? 0);
  const sort = url.searchParams.get('sort') ?? 'featured';

  let items = (data as Product[]).filter((p) => {
    const text = (p.name + p.category).toLowerCase();
    const okQ = q ? text.includes(q) : true;
    const okPrice = p.price >= min && p.price <= max;
    const okCat = cats.length ? cats.includes(p.category) : true;
    const okRating = p.rating >= rating;
    return okQ && okPrice && okCat && okRating;
  });

  if (sort === 'price-low')  items.sort((a,b)=>a.price-b.price);
  if (sort === 'price-high') items.sort((a,b)=>b.price-a.price);
  if (sort === 'rating')     items.sort((a,b)=>b.rating-a.rating);

  return NextResponse.json({ items });
}
