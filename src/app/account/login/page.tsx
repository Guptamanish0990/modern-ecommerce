// src/app/account/login/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/store/auth";
import { useCartStore } from "@/store/cart";

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const {
    user, hydrated, signIn,
    pendingAdd, redirectTo,
    setPendingAdd, setRedirectTo,
  } = useAuth();

  const addItem = useCartStore((s) => s.addItem);
  const setQty = useCartStore((s: any) => s.setQty as ((id:number, qty:number)=>void) | undefined);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  // already signed in? go where we meant to go
  useEffect(() => {
    if (hydrated && user) {
      router.replace(sp.get("next") || redirectTo || "/account");
    }
  }, [hydrated, user, router, sp, redirectTo]);

  if (!hydrated) return null;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // demo auth
    signIn({
      id: crypto.randomUUID(),
      name: name || email.split("@")[0],
      email,
    });

    // if we had a pending add → add now
    if (pendingAdd) {
      addItem({
        id: pendingAdd.id,
        name: pendingAdd.name,
        price: pendingAdd.price,
        image: pendingAdd.image ?? "", // satisfy cart typing
      });
      if (pendingAdd.qty > 1 && setQty) {
        setQty(pendingAdd.id, pendingAdd.qty);
      }
      setPendingAdd(null);
    }

    const dest = sp.get("next") || redirectTo || "/account";
    setRedirectTo(null);
    router.replace(dest);
  };

  return (
    <main className="mx-auto max-w-md p-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold mb-1">Sign in</h1>
        <p className="text-gray-600 mb-6">Welcome back to LuxStore.</p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Name (optional)</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Your name"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700"
          >
            Continue
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-600">
          New here?{" "}
          <Link href="/account/register" className="text-indigo-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
