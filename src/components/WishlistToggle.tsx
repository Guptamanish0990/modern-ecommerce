"use client";

import { useWishlistStore } from "@/store/wishlist";
import useGuardedAction from "@/hooks/useGuardedAction";

export default function WishlistToggle({ productId }: { productId: number }) {
  const items = useWishlistStore((s) => s.items);
  const add = useWishlistStore((s) => s.addItem);
  const remove = useWishlistStore((s) => s.removeItem);
  const guard = useGuardedAction();

  const isIn = items.includes(productId);

  const toggle = () =>
    guard(() => {
      if (isIn) remove(productId);
      else add(productId);
    });

  return (
    <button
      onClick={toggle}
      className={`rounded-xl border px-3 py-2 transition ${
        isIn ? "border-rose-300 text-rose-600 bg-rose-50" : "hover:bg-gray-50"
      }`}
      aria-label={isIn ? "Remove from wishlist" : "Add to wishlist"}
      title={isIn ? "Remove from wishlist" : "Add to wishlist"}
    >
      {isIn ? "♥ In Wishlist" : "♡ Wishlist"}
    </button>
  );
}
