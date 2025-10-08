"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ScrollToTopOnNavigate() {
  const pathname = usePathname();
  const search = useSearchParams();

  useEffect(() => {
    // If navigating to an anchor (/#section), don't force top.
    if (typeof window !== "undefined" && window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, search?.toString()]);

  return null;
}
