// src/components/Footer.tsx
"use client";

import Link from "next/link";

const GITHUB_URL = "https://github.com/Guptamanish0990"; // ← set your profile

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-14">
      {/* Gradient background that matches your logo */}
      <div className="bg-gradient-to-br from-[#7A5CFF] via-[#7D5BFF] to-[#9C4DFF] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {/* top grid */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr,1fr,1fr,1.2fr]">
            {/* brand */}
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20 backdrop-blur">
                  {/* mark */}
                  <span className="text-lg font-extrabold">L</span>
                </div>
                <span className="text-lg font-bold">LuxStore</span>
              </div>
              <p className="mt-3 max-w-xs text-sm text-white/80">
                Premium products with great design and performance — carefully curated for you.
              </p>

              {/* socials */}
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white transition"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M12 .5a12 12 0 00-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.4-1.34-1.77-1.34-1.77-1.09-.76.08-.74.08-.74 1.21.08 1.85 1.24 1.85 1.24 1.07 1.83 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.9 0-1.3.47-2.36 1.24-3.19-.12-.3-.54-1.51.12-3.16 0 0 1.01-.32 3.3 1.22a11.4 11.4 0 016 0c2.29-1.54 3.3-1.22 3.3-1.22.66 1.65.24 2.86.12 3.16.78.83 1.24 1.9 1.24 3.2 0 4.58-2.81 5.59-5.49 5.88.43.37.82 1.1.82 2.23v3.3c0 .32.21.7.83.58A12 12 0 0012 .5z" />
                  </svg>
                </a>
               
                <a
                  href="https://www.linkedin.com/in/guptamanish0990"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white transition"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M19 3A2.94 2.94 0 0122 6v12a2.94 2.94 0 01-3 3H6a2.94 2.94 0 01-3-3V6a2.94 2.94 0 013-3h13zM8.34 18.34v-7.7H6v7.7h2.34zM7.17 9.25a1.35 1.35 0 110-2.7 1.35 1.35 0 010 2.7zM18.34 18.34v-4.15c0-2.22-1.18-3.25-2.75-3.25a2.37 2.37 0 00-2.14 1.17h-.03v-1h-2.27v7.23h2.36v-4c0-1.06.2-2.08 1.52-2.08s1.32 1.14 1.32 2.15v3.93h2.99z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* shop */}
            <div>
              <h4 className="text-sm font-semibold text-white/95">Shop</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
                <li><Link href="/brands" className="hover:text-white">Brands</Link></li>
                <li><Link href="/#top20" className="hover:text-white">Top 20</Link></li>
               {/* <li><Link href="/deals" className="hover:text-white">Deals</Link></li>*/}
              </ul>
            </div>

            {/* support */}
            <div>
              <h4 className="text-sm font-semibold text-white/95">Support</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li><Link href="#" className="hover:text-white">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white">Shipping &amp; Returns</Link></li>
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>

            {/* newsletter */}
            <div>
              <h4 className="text-sm font-semibold text-white/95">Stay in the loop</h4>
              <p className="mt-3 text-sm text-white/80">
                Get new arrivals &amp; deals in your inbox.
              </p>
              <form
                className="mt-3 flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thanks for subscribing!"); // replace with your logic
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/15 bg-white/15 px-3 py-2 text-sm text-white placeholder:text-white/60 outline-none backdrop-blur ring-0 focus:border-white/30"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-white/90 px-4 py-2 text-sm font-medium text-[#6B4DFF] hover:bg-white"
                >
                  Subscribe
                </button>
              </form>
              <div className="mt-4 text-xs text-white/70">
                We care about your data. Read our{" "}
                <Link href="/privacy" className="underline hover:text-white">Privacy Policy</Link>.
              </div>
            </div>
          </div>

          {/* divider */}
          <div className="my-8 h-px bg-white/15" />

          {/* bottom bar */}
          <div className="flex flex-col-reverse items-center justify-between gap-3 text-sm text-white/85 sm:flex-row">
            <div className="text-center sm:text-left">
              © {year} LuxStore. All rights reserved.
            </div>

            <div className="flex items-center gap-2">
              <span className="text-white/70">Built by</span>
              <a
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white ring-1 ring-white/15 hover:bg-white/15 transition"
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#6B4DFF] text-[11px] font-bold">
                  MG
                </span>
                <span>Manish&nbsp;Gupta</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* subtle top separator to blend with page */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#7A5CFF]/30 to-transparent" />
    </footer>
  );
}
