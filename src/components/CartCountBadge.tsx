// src/components/CartCountBadge.tsx
"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart";

export default function CartCountBadge() {
  // Recompute on every cart state change
  const count = useCartStore((s) => s.getTotalItems());
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Avoid hydration mismatch & hide when empty
  if (!mounted || count <= 0) return null;

  return (
    <span className="absolute -top-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-indigo-500 text-[11px] font-medium text-white">
      {count}
    </span>
  );
}
