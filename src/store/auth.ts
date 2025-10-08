// src/store/auth.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type User = { id: string; name: string; email: string };

export type PendingAdd = {
  id: number;
  name: string;
  price: number;   // INR
  image?: string;  // optional here; we’ll default when adding to cart
  qty: number;
};

export type AuthState = {
  user: User | null;
  hydrated: boolean;

  // intent (persisted so page transitions survive)
  pendingAdd: PendingAdd | null;
  redirectTo: string | null;

  // actions
  markHydrated: () => void;
  signIn: (user: User) => void;
  signOut: () => void;

  setPendingAdd: (p: PendingAdd | null) => void;
  setRedirectTo: (path: string | null) => void;
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      hydrated: false,

      pendingAdd: null,
      redirectTo: null,

      markHydrated: () => set({ hydrated: true }),
      signIn: (user) => set({ user }),
      signOut: () => set({ user: null }),

      setPendingAdd: (p) => set({ pendingAdd: p }),
      setRedirectTo: (path) => set({ redirectTo: path }),
    }),
    {
      name: "luxstore:auth",
      // persist user + intent
      partialize: (s) => ({
        user: s.user,
        pendingAdd: s.pendingAdd,
        redirectTo: s.redirectTo,
      }),
      onRehydrateStorage: () => (state) => state?.markHydrated(),
    }
  )
);
