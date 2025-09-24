const API_BASE = "https://localhost:7273/api";

export async function fetchStocks() {
  const res = await fetch(`${API_BASE}/stocks`);
  if (!res.ok) throw new Error("Failed to fetch stocks");
  return res.json();
}

export async function addStock(stock) {
  const res = await fetch(`${API_BASE}/stocks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(stock),
  });
  if (!res.ok) throw new Error("Failed to add stock");
}

export async function updateQuantity(symbol, quantity) {
  const res = await fetch(`${API_BASE}/stocks/${symbol}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  if (!res.ok) throw new Error("Failed to update stock");
}

export async function fetchPortfolioValue() {
  const res = await fetch(`${API_BASE}/portfolio/value`);
  if (!res.ok) throw new Error("Failed to fetch portfolio value");
  return res.json();
}
