// src/components/AuthHydrator.tsx
"use client";

import { useEffect } from "react";
import { useAuth } from "@/store/auth";

export default function AuthHydrator() {
  const markHydrated = useAuth((s) => s.markHydrated);
  const signIn = useAuth((s) => s.signIn);
  const signOut = useAuth((s) => s.signOut);

  useEffect(() => {
    markHydrated();

    // multi-tab sync (optional)
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "luxstore:auth") return;
      try {
        const parsed = e.newValue ? JSON.parse(e.newValue) : null;
        const nextUser = parsed?.state?.user ?? null;
        if (nextUser) signIn(nextUser);
        else signOut();
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [markHydrated, signIn, signOut]);

  return null;
}
