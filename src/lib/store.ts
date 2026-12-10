/**
 * Local data layer (localStorage). Each repo mirrors a planned Supabase table
 * (products, orders, store_settings — see docs/supabase-schema.sql), so swapping
 * the read/write functions for Supabase calls keeps every component unchanged.
 */
import { useSyncExternalStore } from "react";
import { SEED_PRODUCTS, SEED_SETTINGS } from "./seed";
import type { Order, Product, StoreSettings } from "./types";
import { addLine, setQty, type CartLine } from "./cart-math";

function createStore<T>(key: string, seed: T, persist = true, migrate?: (v: T) => T) {
  let value: T = seed;
  let loaded = false;
  const listeners = new Set<() => void>();
  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    if (!persist) return;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) value = JSON.parse(raw) as T;
      if (raw && migrate) value = migrate(value);
    } catch { /* ignore corrupt storage */ }
  };
  return {
    get: () => { load(); return value; },
    set(next: T | ((prev: T) => T)) {
      load();
      value = typeof next === "function" ? (next as (p: T) => T)(value) : next;
      if (persist) {
        try { window.localStorage.setItem(key, JSON.stringify(value)); }
        catch { throw new Error("Не вдалося зберегти: сховище браузера переповнене (зменште розмір фото)."); }
      }
      listeners.forEach((l) => l());
    },
    subscribe(l: () => void) { listeners.add(l); return () => listeners.delete(l); },
    seed,
  };
}

function useStore<T>(s: ReturnType<typeof createStore<T>>) {
  return useSyncExternalStore(s.subscribe, s.get, () => s.seed);
}

export const productsStore = createStore<Product[]>("noir.products.v3", SEED_PRODUCTS, true, (list) =>
  // Fill in standard volumes for seeded products still saved with 0 ml.
  list.map((p) => {
    const seed = SEED_PRODUCTS.find((s) => s.id === p.id);
    const ml = seed?.volumes[0]?.ml ?? 0;
    return ml && p.volumes.length === 1 && p.volumes[0]!.ml === 0 ? { ...p, volumes: [{ ...p.volumes[0]!, ml }] } : p;
  }));
export const ordersStore = createStore<Order[]>("noir.orders.v1", []);
export const settingsStore = createStore<StoreSettings>("noir.settings.v1", SEED_SETTINGS);
export const cartStore = createStore<CartLine[]>("noir.cart.v1", []);
const uiStore = createStore<{ cartOpen: boolean; quickOpen: boolean; product: string | null }>(
  "noir.ui", { cartOpen: false, quickOpen: false, product: null }, false);

export const useProducts = () => useStore(productsStore);
export const useOrders = () => useStore(ordersStore);
export const useSettings = () => useStore(settingsStore);
export const useCart = () => useStore(cartStore);
export const useUI = () => useStore(uiStore);

export const ui = {
  openCart: () => uiStore.set((s) => ({ ...s, cartOpen: true })),
  setCart: (open: boolean) => uiStore.set((s) => ({ ...s, cartOpen: open })),
  setQuick: (open: boolean) => uiStore.set((s) => ({ ...s, quickOpen: open })),
  showProduct: (id: string | null) => uiStore.set((s) => ({ ...s, product: id })),
};

export const cart = {
  add(p: Product, ml: number, qty = 1) {
    const v = p.volumes.find((x) => x.ml === ml) ?? p.volumes[0];
    if (!v) return;
    cartStore.set((lines) => addLine(lines, { productId: p.id, name: p.name, brandRef: p.brandRef, image: p.image, ml: v.ml, price: v.price }, qty));
  },
  setQty: (key: string, qty: number) => cartStore.set((l) => setQty(l, key, qty)),
  clear: () => cartStore.set([]),
};

export function createOrder(o: Omit<Order, "id" | "number" | "createdAt" | "status">): Order {
  const now = new Date();
  const order: Order = {
    ...o,
    id: crypto.randomUUID(),
    number: `NP-${String(now.getTime()).slice(-6)}`,
    createdAt: now.toISOString(),
    status: "new",
  };
  ordersStore.set((list) => [order, ...list]);
  return order;
}

export const ADMIN_SESSION_KEY = "noir.admin.session";
