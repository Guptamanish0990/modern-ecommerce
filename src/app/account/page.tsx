// src/app/account/page.tsx
"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useAuth } from "@/store/auth";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";

function initials(name?: string) {
  if (!name) return "👤";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts[1]?.[0] ?? "";
  return (first + last || first || "👤").toUpperCase();
}

export default function AccountPage() {
  const { user, signOut, hydrated } = useAuth();

  // counts (defensively read in case APIs differ)
  const wishlistCount = useWishlistStore((s: any) => (s.items?.length as number) ?? 0);
  const cartItems = useCartStore((s: any) => s.items ?? []);
  const cartCount = useMemo(
    () => cartItems.reduce((n: number, it: any) => n + (it.qty ?? 1), 0),
    [cartItems]
  );

  // Skeleton while the auth store hydrates
  if (!hydrated) {
    return (
      <main className="max-w-5xl mx-auto p-6">
        <div className="h-8 w-48 rounded-lg bg-gray-200 animate-pulse mb-6" />
        <div className="h-40 rounded-2xl bg-gray-100 animate-pulse" />
      </main>
    );
  }

  // Not signed in → friendly prompt
  if (!user) {
    return (
      <main className="max-w-5xl mx-auto p-6">
        <div className="rounded-3xl overflow-hidden shadow-sm border border-gray-200">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
            <h1 className="text-2xl font-bold">Welcome to LuxStore</h1>
            <p className="opacity-90">Sign in to see orders, wishlist and more.</p>
          </div>
          <div className="p-6 bg-white">
            <div className="flex gap-3">
              <Link
                href="/account/login"
                className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
              >
                Sign in
              </Link>
              <Link
                href="/account/register"
                className="inline-flex items-center rounded-xl border border-indigo-200 px-4 py-2 text-indigo-600 hover:bg-indigo-50"
              >
                Create account
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Signed in → sleek dashboard
  return (
    <main className="max-w-6xl mx-auto p-6">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Account</h1>
        <p className="text-gray-600">Manage your profile, orders and preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile card */}
        <section className="lg:col-span-1 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-[2px]">
              <div className="h-full w-full rounded-full bg-white grid place-items-center text-lg font-semibold text-indigo-700">
                {initials(user.name)}
              </div>
            </div>
            <div>
              <div className="font-semibold text-gray-900">{user.name}</div>
              <div className="text-sm text-gray-600">{user.email}</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-center">
              <div className="text-xs text-gray-500">Wishlist</div>
              <div className="text-lg font-semibold text-indigo-700">{wishlistCount}</div>
            </div>
            <div className="rounded-xl bg-purple-50 p-3 text-center">
              <div className="text-xs text-gray-500">Cart</div>
              <div className="text-lg font-semibold text-purple-700">{cartCount}</div>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3 text-center">
              <div className="text-xs text-gray-500">Orders</div>
              <div className="text-lg font-semibold text-emerald-700">Demo</div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="/"
              className="rounded-xl border px-4 py-2 hover:bg-gray-50 text-center"
            >
              Go shopping
            </Link>
            <button
              onClick={signOut}
              className="rounded-xl bg-rose-500 px-4 py-2 text-white hover:bg-rose-600"
            >
              Sign out
            </button>
          </div>
        </section>

        {/* Quick actions / navigation */}
        <section className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Quick actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/orders"
              className="group rounded-2xl border p-4 hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                📦
              </div>
              <div className="font-medium">Your Orders</div>
              <p className="text-sm text-gray-600">Track, cancel or reorder items</p>
            </Link>

            <Link
              href="/wishlist"
              className="group rounded-2xl border p-4 hover:border-rose-200 hover:bg-rose-50/50 transition-colors"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                ❤️
              </div>
              <div className="font-medium">Wishlist</div>
              <p className="text-sm text-gray-600">All your saved products</p>
            </Link>

            <Link
              href="/cart"
              className="group rounded-2xl border p-4 hover:border-purple-200 hover:bg-purple-50/50 transition-colors"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                🛒
              </div>
              <div className="font-medium">Cart</div>
              <p className="text-sm text-gray-600">Checkout when you’re ready</p>
            </Link>

            <Link
              href="/categories"
              className="group rounded-2xl border p-4 hover:border-emerald-200 hover:bg-emerald-50/50 transition-colors"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                🧭
              </div>
              <div className="font-medium">Browse Categories</div>
              <p className="text-sm text-gray-600">Find products by interest</p>
            </Link>

            <Link
              href="/brands"
              className="group rounded-2xl border p-4 hover:border-amber-200 hover:bg-amber-50/50 transition-colors"
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                🏷️
              </div>
              <div className="font-medium">Brands</div>
              <p className="text-sm text-gray-600">Shop by your favourites</p>
            </Link>

            <a
              href="#"
              className="group rounded-2xl border p-4 hover:border-gray-200 hover:bg-gray-50 transition-colors"
              onClick={(e) => e.preventDefault()}
            >
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700">
                ⚙️
              </div>
              <div className="font-medium">Profile Settings</div>
              <p className="text-sm text-gray-600">(Demo) Coming soon</p>
            </a>
          </div>

          {/* Recent activity (demo) */}
          <div className="mt-8">
            <h3 className="font-semibold mb-3">Recent activity</h3>
            <ul className="divide-y divide-gray-100 rounded-xl border">
              <li className="p-4 text-sm text-gray-700">
                • Signed in as <span className="font-medium">{user.email}</span>
              </li>
              <li className="p-4 text-sm text-gray-700">• Viewed your account dashboard</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
