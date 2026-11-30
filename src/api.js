const BASE = import.meta.env.VITE_API_BASE ?? '';

export async function fetchPortfolio() {
  const res = await fetch(`${BASE}/api/portfolio`);
  if (!res.ok) throw new Error(`Failed to load portfolio (${res.status})`);
  return res.json();
}
