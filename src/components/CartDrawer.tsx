// src/components/CartDrawer.tsx
"use client";

import { useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { useAuth } from "@/store/auth";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type CartItem = {
  id: number;
  name: string;
  price: number;     // INR
  quantity?: number; // support both shapes
  qty?: number;
  image?: string;
};

const INR = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const router = useRouter();

  // ---- Zustand selections (ALWAYS run before any return) ----
  const items = useCartStore((s) => (s.items as CartItem[]) ?? []);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);          // 👈 use clearCart
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);

  const user = useAuth((s: any) => s.user);

  // ---- Derived ----
  const total = useMemo(() => {
    // use store’s total for consistency
    return typeof getTotalPrice === "function"
      ? getTotalPrice()
      : items.reduce(
          (sum, it) => sum + (Number(it.price) || 0) * (it.quantity ?? it.qty ?? 1),
          0
        );
  }, [items, getTotalPrice]);

  // ---- Effects ----
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  // ---- Handlers ----
  const dec = useCallback(
    (id: number, qty: number) => {
      const next = qty - 1;
      if (next <= 0) return removeItem(id);
      updateQuantity(id, next);
    },
    [removeItem, updateQuantity]
  );

  const inc = useCallback(
    (id: number, qty: number) => updateQuantity(id, qty + 1),
    [updateQuantity]
  );

  const goCheckout = useCallback(() => {
    if (!user) {
      router.push("/account/login?next=/cart");
      return;
    }
    router.push("/cart");
  }, [router, user]);

  const goViewCart = useCallback(() => router.push("/cart"), [router]);

  // Early return AFTER hooks
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 drawer z-50 bg-white shadow-2xl">
        <div className="flex h-full flex-col p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Shopping Cart</h3>
            <button onClick={onClose} className="rounded-lg p-2 hover:bg-gray-100" aria-label="Close">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="mb-4 text-6xl">🛒</div>
              <h3 className="mb-2 text-lg font-semibold">Your cart is empty</h3>
              <p className="mb-4 text-gray-600">Add some products to get started!</p>
              <button onClick={onClose} className="rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700">
                Continue shopping
              </button>
            </div>
          ) : (
            <>
              <div className="scrollbar-thin mr-1 flex-1 space-y-4 overflow-y-auto pr-1">
                {items.map((item) => {
                  const qty = item.quantity ?? item.qty ?? 1;
                  const line = (Number(item.price) || 0) * qty;
                  return (
                    <div key={item.id} className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
                      <img
                        src={item.image || ""}
                        alt={item.name}
                        className="h-16 w-16 rounded-lg object-cover"
                        onError={(e) => ((e.currentTarget as HTMLImageElement).src =
                          "https://placehold.co/100x100/667eea/ffffff?text=Item")}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="line-clamp-2 text-sm font-medium">{item.name}</div>
                        <div className="mt-1 text-xs text-gray-500">
                          Unit: <span className="font-medium">{INR(item.price)}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <button onClick={() => dec(item.id, qty)} className="grid h-8 w-8 place-items-center rounded-full bg-gray-200 hover:bg-gray-300">−</button>
                          <span className="select-none tabular-nums">{qty}</span>
                          <button onClick={() => inc(item.id, qty)} className="grid h-8 w-8 place-items-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700">+</button>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{INR(line)}</div>
                        <button onClick={() => removeItem(item.id)} className="mt-2 text-sm text-rose-600 hover:text-rose-700">
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 border-t pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-xl font-bold text-indigo-600">{INR(total)}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={goViewCart} className="w-1/2 rounded-xl border px-4 py-2 hover:bg-gray-50">
                    View Cart
                  </button>
                  <button onClick={goCheckout} className="w-1/2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-white hover:from-indigo-600 hover:to-purple-700">
                    Checkout
                  </button>
                </div>

                {/* uses clearCart safely */}
                <button
                  onClick={clearCart}
                  className="mt-2 w-full rounded-xl border px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
                  title="Remove all items"
                >
                  Clear cart
                </button>

                {!user && (
                  <p className="mt-2 text-center text-xs text-gray-500">
                    You’ll be asked to sign in before checkout.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
