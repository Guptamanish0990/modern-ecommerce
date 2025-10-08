"use client";

import { useCartStore } from "@/store/cart";
import useGuardedAction from "@/hooks/useGuardedAction";

type Props = {
  id: number;
  name: string;
  price: number;     // INR value
  image?: string;
  qty?: number;
  className?: string;
};

export default function AddToCartButton({
  id,
  name,
  price,
  image,
  qty = 1,
  className,
}: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const guard = useGuardedAction();

  const onClick = () =>
    guard(
      () => {
        addItem({ id, name, price, image: image ?? "" });
        // (optional) agar aapke store me setQty hai to yahan qty set kar sakte ho
      },
      "/cart" // login ke baad yahan bhej do
    );

  return (
    <button
      onClick={onClick}
      className={
        className ??
        "rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
      }
      aria-label="Add to cart"
      title="Add to cart"
    >
      Add to Cart
    </button>
  );
}
