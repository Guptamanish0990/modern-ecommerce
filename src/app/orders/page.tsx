"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useOrders, type Order, type OrderStatus } from "@/store/orders";
import { useAuth } from "@/store/auth"; // the same auth store you already use
import products from "@/data/products.json";

const INR = (n: number) => `₹${Number(n).toLocaleString("en-IN")}`;

const statusClasses: Record<OrderStatus, string> = {
  Processing: "bg-amber-100 text-amber-700",
  Shipped: "bg-sky-100 text-sky-700",
  Delivered: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-rose-100 text-rose-700",
};

export default function OrdersPage() {
  const { user, hydrated: authReady } = useAuth();
  const { orders, seedDemo, cancelOrder } = useOrders();
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => setMounted(true), []);

  // Seed demo orders once (only if empty)
  useEffect(() => {
    if (mounted && orders.length === 0) seedDemo(products as any[]);
  }, [mounted, orders.length, seedDemo]);

  const sorted = useMemo<Order[]>(
    () => [...orders].sort((a, b) => +new Date(b.date) - +new Date(a.date)),
    [orders]
  );

  // Avoid hydration mismatches while auth store hydrates
  if (!authReady) {
    return (
      <main className="max-w-5xl mx-auto p-6">
        <div className="h-10 w-48 rounded bg-gray-200 animate-pulse mb-4" />
        <div className="h-40 rounded-2xl bg-gray-100 animate-pulse" />
      </main>
    );
  }

  // Not signed in → nudge to account
  if (!user) {
    return (
      <main className="max-w-4xl mx-auto p-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-semibold mb-2">Orders</h1>
          <p className="text-gray-600 mb-4">
            You need to sign in to view your orders.
          </p>
          <Link
            href="/account"
            className="inline-block rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
          >
            Go to Sign In
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Your Orders</h1>

      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="text-6xl mb-3">📦</div>
          <h3 className="text-lg font-semibold mb-1">No orders yet</h3>
          <p className="text-gray-600 mb-4">
            Start shopping and your orders will appear here.
          </p>
          <Link
            href="/"
            className="inline-block rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
          >
            Go shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {sorted.map((o) => {
            const isOpen = !!expanded[o.id];
            return (
              <div
                key={o.id}
                className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusClasses[o.status]}`}
                    >
                      {o.status}
                    </span>
                    <div className="text-sm text-gray-500">
                      <span className="font-medium text-gray-900">{o.id}</span>{" "}
                      • {new Date(o.date).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="font-semibold text-gray-900">
                      Total: {INR(o.total)}
                    </div>
                    <button
                      onClick={() =>
                        setExpanded((s) => ({ ...s, [o.id]: !s[o.id] }))
                      }
                      className="rounded-xl border px-3 py-1.5 text-sm hover:bg-gray-50"
                    >
                      {isOpen ? "Hide items" : "View items"}
                    </button>
                    {o.status !== "Cancelled" && (
                      <button
                        onClick={() => cancelOrder(o.id)}
                        className="rounded-xl border px-3 py-1.5 text-sm text-rose-600 hover:bg-rose-50 border-rose-200"
                        title="Mark as cancelled (demo)"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>

                {/* Items */}
                {isOpen && (
                  <div className="border-t border-gray-100 p-4">
                    <ul className="divide-y divide-gray-100">
                      {o.items.map((it, idx) => (
                        <li key={`${o.id}-${it.id}-${idx}`} className="py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={it.image}
                              alt={it.name}
                              className="h-14 w-14 rounded-lg object-cover"
                              onError={(e) => {
                                e.currentTarget.src =
                                  "https://placehold.co/80x80/EEF2FF/3730A3?text=LS";
                              }}
                            />
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">
                                {it.name}
                              </div>
                              <div className="text-sm text-gray-500">
                                Qty: {it.qty}
                              </div>
                            </div>
                            <div className="font-semibold">
                              {INR(it.price * it.qty)}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
