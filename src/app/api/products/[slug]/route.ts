// src/app/api/products/[slug]/route.ts
import { NextResponse } from "next/server";
import data from "@/data/products.json";
export function GET(_: Request, { params }: { params: { slug: string } }) {
  const p = (data as any[]).find((x) => x.slug === params.slug);
  if (!p) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(p);
}
