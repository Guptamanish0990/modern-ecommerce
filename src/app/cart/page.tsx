"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useCartStore } from "@/store/cart";

const INR = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function CartPage() {
  // Get cart store methods
  const items = useCartStore((s) => s.items ?? []);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);

  // Avoid hydration flicker
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  
  if (!mounted) {
    return (
      <main className="mx-auto max-w-4xl p-6">
        <div className="h-7 w-40 rounded bg-gray-200 animate-pulse mb-4" />
        <div className="h-32 rounded-2xl bg-gray-100 animate-pulse" />
      </main>
    );
  }

  const subtotal = getTotalPrice ? getTotalPrice() : items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleIncrement = (item) => {
    if (updateQuantity) {
      updateQuantity(item.id, item.quantity + 1);
    } else if (addItem) {
      addItem({ ...item, quantity: 1 });
    }
  };

  const handleDecrement = (item) => {
    const currentQuantity = item.quantity || 1;
    if (currentQuantity <= 1) {
      removeItem?.(item.id);
    } else if (updateQuantity) {
      updateQuantity(item.id, currentQuantity - 1);
    }
  };

  const handleRemove = (id) => {
    removeItem?.(id);
  };

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <div className="text-6xl mb-3">🛒</div>
          <h3 className="text-lg font-semibold mb-1">Your cart is empty</h3>
          <p className="text-gray-600 mb-6">Browse products and add your favorites.</p>
          <Link
            href="/"
            className="inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <img
                  src={item.image || ""}
                  alt={item.name}
                  className="h-20 w-20 rounded-lg object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/120x120/EEF2FF/3730A3?text=LS";
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">{item.name}</div>
                  <div className="text-sm text-gray-500 mt-0.5">Price: {INR(item.price)}</div>
                  <div className="mt-3 inline-flex items-center rounded-lg border">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => handleDecrement(item)}
                      className="px-3 py-1.5 hover:bg-gray-50"
                    >
                      −
                    </button>
                    <span className="px-4 py-1.5 border-l border-r select-none">{item.quantity || 1}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => handleIncrement(item)}
                      className="px-3 py-1.5 hover:bg-gray-50"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{INR(item.price * (item.quantity || 1))}</div>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="mt-2 text-sm text-rose-600 hover:text-rose-700"
                    title="Remove item"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
              >
                ← Continue shopping
              </Link>
              {clearCart && (
                <button
                  onClick={() => clearCart()}
                  className="text-sm rounded-xl border px-4 py-2 hover:bg-gray-50"
                >
                  Clear cart
                </button>
              )}
            </div>
          </div>

          {/* Summary */}
          <aside className="rounded-2xl border border-gray-200 bg-white p-5 h-fit shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium">{INR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>Included</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">{INR(subtotal)}</span>
              </div>
            </div>

            <button
              className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700 disabled:opacity-60"
              disabled={items.length === 0}
              onClick={() => alert("Demo checkout")}
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}