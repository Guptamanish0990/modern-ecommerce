// src/components/ProfileMenu.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/store/auth";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ProfileMenu() {
  const { user, hydrated, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!boxRef.current) return;
      if (!boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // If not hydrated yet, render a placeholder to avoid hydration mismatch
  if (!hydrated) {
    return (
      <div className="h-10 w-28 rounded-full bg-gray-200/70 animate-pulse" />
    );
  }

  // Not signed in → show Sign In button (no popover)
  if (!user) {
    return (
      <Link
        href="/account"
        className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-2 rounded-full hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105"
      >
        Sign In
      </Link>
    );
  }

  return (
    <div
      ref={boxRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-gray-200 bg-white hover:shadow-md transition-all"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="size-8 grid place-items-center rounded-full text-white text-sm font-semibold bg-gradient-to-r from-indigo-500 to-purple-600">
          {initials(user.name)}
        </span>
        <span className="hidden sm:block text-sm font-medium text-gray-800">
          {user.name}
        </span>
        <svg
          className={`h-4 w-4 text-gray-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Popover */}
      <div
        className={`absolute right-0 mt-2 w-72 origin-top-right rounded-2xl border border-gray-200 bg-white shadow-2xl ring-1 ring-black/5 transition-all
        ${open ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-95"}`}
        role="menu"
      >
        <div className="p-4 border-b border-gray-100">
          <p className="text-xs text-gray-500">Signed in as</p>
          <p className="font-medium text-gray-900">{user.name}</p>
          <p className="text-xs text-gray-500 truncate">{user.email}</p>
        </div>

        <nav className="p-1">
          <MenuLink href="/account" label="My Account" />
          <MenuLink href="/orders" label="Orders" />
          <MenuLink href="/wishlist" label="Wishlist" />
          <MenuLink href="/cart" label="Cart" />
        </nav>

        <div className="p-2">
          <button
            onClick={() => signOut()}
            className="w-full py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm font-medium text-gray-800 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}

function MenuLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-700 hover:bg-gray-100"
      role="menuitem"
    >
      <span>{label}</span>
    </Link>
  );
}
