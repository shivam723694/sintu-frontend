const BASE = '/api';

export async function fetchProducts(category = 'all') {
  const url = category && category !== 'all'
    ? `${BASE}/products?category=${category}`
    : `${BASE}/products`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function placeOrder(payload) {
  const res = await fetch(`${BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to place order');
  return res.json();
}
