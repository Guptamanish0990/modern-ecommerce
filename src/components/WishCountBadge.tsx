"use client";

import { useEffect, useState } from "react";
import { useWishlist } from "@/store/wishlist";

export default function WishCountBadge() {
  const wishCount = useWishlist((s) => s.ids.length);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 grid place-items-center">
      {mounted ? wishCount : 0}
    </span>
  );
}
