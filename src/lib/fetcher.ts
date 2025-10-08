// Works in RSC/SSR and in the browser
function getBaseUrl() {
  if (typeof window !== 'undefined') return ''; // browser: use relative URL
  // server: prefer env, then dev fallback
  const port = process.env.PORT ?? '3000';
  return process.env.NEXT_PUBLIC_BASE_URL || `http://localhost:${port}`;
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = getBaseUrl();
  const url = /^https?:\/\//.test(path)
    ? path
    : `${base}${path.startsWith('/') ? '' : '/'}${path}`;

  const res = await fetch(url, { ...init, next: { revalidate: 30 } });
  if (!res.ok) throw new Error((await res.text().catch(() => null)) || `HTTP ${res.status}`);
  return res.json() as Promise<T>;
}
