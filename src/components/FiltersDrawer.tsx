"use client";

import { useEffect, useState } from "react";
import FiltersSidebar from "./FiltersSidebar";

type FiltersProps = {
  priceRange: number;
  setPriceRange: (v: number) => void;
  selectedCategories: string[];
  setSelectedCategories: (v: string[]) => void;
  selectedRating: number | null;
  setSelectedRating: (v: number | null) => void;
  onClear: () => void;
};

export default function FiltersDrawer(props: FiltersProps) {
  const [open, setOpen] = useState(false);

  // Lock page scroll when drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      {/* Trigger (mobile only) */}
      <div className="lg:hidden mb-3">
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-gray-50"
          aria-label="Open filters"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18M6 12h12M10 20h4"/>
          </svg>
          Filters
        </button>
      </div>

      {!open ? null : (
        <>
          {/* Overlay (above navbar) */}
          <div
            className="fixed inset-0 z-[55] bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden
          />

          {/* Drawer panel */}
          <aside
            role="dialog"
            aria-modal="true"
            className="fixed inset-y-0 left-0 z-[60] w-[92vw] max-w-sm bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b px-4 py-3">
              <h2 className="text-base font-semibold">Filters</h2>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
                aria-label="Close filters"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            {/* Content – reuse your sidebar UI */}
            <div className="flex-1 overflow-y-auto p-4">
              <FiltersSidebar {...props} />
            </div>

            {/* Footer actions */}
            <div className="border-t p-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => { props.onClear(); }}
                className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
              >
                Clear
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Apply
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
