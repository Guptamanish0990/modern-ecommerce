"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useAuth } from "@/store/auth";

/**
 * Agar user null ho to login par redirect karta hai (with ?next=...).
 * Warna provided action chala deta hai.
 */
export default function useGuardedAction() {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const user = useAuth((s) => s.user);

  return (action: () => void, nextOverride?: string) => {
    if (!user) {
      const next =
        nextOverride ??
        `${pathname}${search && search.toString() ? `?${search.toString()}` : ""}`;
      router.push(`/account/login?next=${encodeURIComponent(next)}`);
      return;
    }
    action();
  };
}
