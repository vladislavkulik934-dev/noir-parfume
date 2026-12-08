export interface CartLine { key: string; productId: string; name: string; brandRef: string; image: string; ml: number; price: number; qty: number }

export const cartTotal = (lines: CartLine[]) => lines.reduce((s, l) => s + l.price * l.qty, 0);
export const cartCount = (lines: CartLine[]) => lines.reduce((s, l) => s + l.qty, 0);

export function addLine(lines: CartLine[], line: Omit<CartLine, "key" | "qty">, qty = 1): CartLine[] {
  const key = `${line.productId}-${line.ml}`;
  const existing = lines.find((l) => l.key === key);
  if (existing) return lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
  return [...lines, { ...line, key, qty }];
}

export function setQty(lines: CartLine[], key: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter((l) => l.key !== key);
  return lines.map((l) => (l.key === key ? { ...l, qty } : l));
}
