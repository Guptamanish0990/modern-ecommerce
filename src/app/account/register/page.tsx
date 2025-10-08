// src/app/account/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/store/auth";
import { useCartStore } from "@/store/cart";

export default function RegisterPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const {
    signIn,
    pendingAdd,
    redirectTo,
    setPendingAdd,
    setRedirectTo,
  } = useAuth();

  const addItem = useCartStore((s) => s.addItem);
  const setQty = useCartStore(
    (s: any) => s.setQty as ((id: number, qty: number) => void) | undefined
  );

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);
  const [accept, setAccept] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your full name (min 2 chars).";
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) next.email = "Enter a valid email address.";
    if (pwd.length < 6) next.pwd = "Password must be at least 6 characters.";
    if (pwd2 !== pwd) next.pwd2 = "Passwords don’t match.";
    if (!accept) next.accept = "Please accept the Terms to continue.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setSubmitting(true);

      // Demo “account creation” – in a real app you’d call your API here.
      signIn({
        id: crypto.randomUUID(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
      });

      // If we had a pending add-to-cart, add it now
      if (pendingAdd) {
        addItem({
          id: pendingAdd.id,
          name: pendingAdd.name,
          price: pendingAdd.price,
          image: pendingAdd.image ?? "", // satisfy cart's string type
        });
        if (pendingAdd.qty > 1 && setQty) setQty(pendingAdd.id, pendingAdd.qty);
        setPendingAdd(null);
      }

      const dest = sp.get("next") || redirectTo || "/account";
      setRedirectTo(null);
      router.replace(dest);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-md p-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold mb-1">Create your account</h1>
        <p className="text-gray-600 mb-6">
          Join <span className="font-semibold">LuxStore</span> in seconds.
        </p>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Name<span className="text-rose-500">*</span>
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.name ? "border-rose-400" : "border-gray-300"
              }`}
              placeholder="Your name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-err" : undefined}
              required
            />
            {errors.name && (
              <p id="name-err" className="mt-1 text-xs text-rose-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email<span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.email ? "border-rose-400" : "border-gray-300"
              }`}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-err" : undefined}
              required
            />
            {errors.email && (
              <p id="email-err" className="mt-1 text-xs text-rose-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Password<span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                autoComplete="new-password"
                className={`w-full rounded-lg border px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.pwd ? "border-rose-400" : "border-gray-300"
                }`}
                placeholder="••••••••"
                aria-invalid={!!errors.pwd}
                aria-describedby={errors.pwd ? "pwd-err" : undefined}
                required
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 hover:bg-gray-100"
                aria-label={showPwd ? "Hide password" : "Show password"}
              >
                {/* eye icon */}
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </div>
            {errors.pwd && (
              <p id="pwd-err" className="mt-1 text-xs text-rose-600">
                {errors.pwd}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm password<span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPwd2 ? "text" : "password"}
                value={pwd2}
                onChange={(e) => setPwd2(e.target.value)}
                autoComplete="new-password"
                className={`w-full rounded-lg border px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.pwd2 ? "border-rose-400" : "border-gray-300"
                }`}
                placeholder="••••••••"
                aria-invalid={!!errors.pwd2}
                aria-describedby={errors.pwd2 ? "pwd2-err" : undefined}
                required
              />
              <button
                type="button"
                onClick={() => setShowPwd2((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 hover:bg-gray-100"
                aria-label={showPwd2 ? "Hide password" : "Show password"}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </div>
            {errors.pwd2 && (
              <p id="pwd2-err" className="mt-1 text-xs text-rose-600">
                {errors.pwd2}
              </p>
            )}
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={accept}
              onChange={(e) => setAccept(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>
              I agree to the{" "}
              <a href="#" className="text-indigo-600 hover:underline">
                Terms & Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-indigo-600 hover:underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {errors.accept && (
            <p className="mt-1 text-xs text-rose-600">{errors.accept}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting ? "Creating account…" : "Create account"}
          </button>
        </form>

        <div className="mt-6 h-px bg-gray-100" />

        <p className="mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/account/login" className="text-indigo-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
