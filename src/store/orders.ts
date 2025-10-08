"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderItem = {
  id: number;
  name: string;
  image: string;
  price: number; // already INR (like your UI: price * 83)
  qty: number;
};

export type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

export type Order = {
  id: string;       // e.g. LS-20240630-003
  date: string;     // ISO
  status: OrderStatus;
  items: OrderItem[];
  total: number;    // INR total
};

type OrdersState = {
  orders: Order[];
  addOrder: (o: Order) => void;
  cancelOrder: (orderId: string) => void;
  seedDemo: (products: any[]) => void;
  clear: () => void;
};

export const useOrders = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (o) => set({ orders: [o, ...get().orders] }),
      cancelOrder: (id) =>
        set({
          orders: get().orders.map((o) =>
            o.id === id ? { ...o, status: "Cancelled" } : o
          ),
        }),
      clear: () => set({ orders: [] }),
      seedDemo: (products) => {
        if (get().orders.length > 0) return;

        const bySlug = (slug: string) => products.find((p: any) => p.slug === slug);

        // Fallbacks if specific slugs don’t exist in your JSON
        const a = bySlug("portable-bluetooth-speaker") ?? products[10];
        const b = bySlug("ceramic-dinner-plate-set") ?? products[11];
        const c = bySlug("leather-crossbody-bag") ?? products[15];
        const d = bySlug("noise-cancelling-earbuds") ?? products[19];
        const e = bySlug("modern-floor-lamp") ?? products[20];
        const f = bySlug("designer-sneakers") ?? products[21];

        const toItem = (p: any, qty: number): OrderItem => ({
          id: p.id,
          name: p.name,
          image: p.image,
          qty,
          price: Math.round(p.price * 83),
        });

        const sum = (items: OrderItem[]) =>
          items.reduce((s, x) => s + x.price * x.qty, 0);

        const order1: Order = {
          id: "LS-20240101-001",
          date: "2024-01-01T10:00:00Z",
          status: "Delivered",
          items: [toItem(a, 2), toItem(b, 1)],
          total: sum([toItem(a, 2), toItem(b, 1)]),
        };
        const order2: Order = {
          id: "LS-20240415-002",
          date: "2024-04-15T14:30:00Z",
          status: "Shipped",
          items: [toItem(c, 1), toItem(d, 1), toItem(e, 1)],
          total: sum([toItem(c, 1), toItem(d, 1), toItem(e, 1)]),
        };
        const order3: Order = {
          id: "LS-20240630-003",
          date: "2024-06-30T09:15:00Z",
          status: "Processing",
          items: [toItem(f, 2)],
          total: sum([toItem(f, 2)]),
        };

        set({ orders: [order3, order2, order1] });
      },
    }),
    { name: "luxstore.orders" }
  )
);
