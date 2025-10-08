export async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, { ...init, next: { revalidate: 30 } });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
