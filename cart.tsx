import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartItem } from "./types";

type CartCtx = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productId: string, size: number, color: string) => void;
  setQty: (productId: string, size: number, color: string, qty: number) => void;
  clear: () => void;
  subtotal: number;
  count: number;
  coupon: string | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  discount: number;
  shipping: number;
  total: number;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = "elite-cart-v1";
const COUPON_KEY = "elite-coupon-v1";

const COUPONS: Record<string, number> = { ELITE10: 0.1, NEW20: 0.2, SHOES15: 0.15 };

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
      const c = localStorage.getItem(COUPON_KEY);
      if (c) setCoupon(c);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items]);

  const key = (i: { productId: string; size: number; color: string }) =>
    `${i.productId}-${i.size}-${i.color}`;

  const add = (item: CartItem) =>
    setItems((prev) => {
      const k = key(item);
      const existing = prev.find((p) => key(p) === k);
      if (existing) return prev.map((p) => (key(p) === k ? { ...p, quantity: p.quantity + item.quantity } : p));
      return [...prev, item];
    });

  const remove = (productId: string, size: number, color: string) =>
    setItems((prev) => prev.filter((p) => !(p.productId === productId && p.size === size && p.color === color)));

  const setQty = (productId: string, size: number, color: string, qty: number) =>
    setItems((prev) =>
      prev.map((p) => (p.productId === productId && p.size === size && p.color === color ? { ...p, quantity: Math.max(1, qty) } : p))
    );

  const clear = () => { setItems([]); setCoupon(null); localStorage.removeItem(COUPON_KEY); };

  const applyCoupon = (code: string) => {
    const c = code.trim().toUpperCase();
    if (COUPONS[c] !== undefined) {
      setCoupon(c);
      localStorage.setItem(COUPON_KEY, c);
      return { ok: true, message: `Coupon "${c}" applied — ${Math.round(COUPONS[c] * 100)}% off` };
    }
    return { ok: false, message: "Invalid coupon code" };
  };

  const value = useMemo<CartCtx>(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const discount = coupon && COUPONS[coupon] ? +(subtotal * COUPONS[coupon]).toFixed(2) : 0;
    const shipping = subtotal === 0 ? 0 : subtotal - discount > 100 ? 0 : 12;
    const total = +(subtotal - discount + shipping).toFixed(2);
    return { items, add, remove, setQty, clear, subtotal, count, coupon, applyCoupon, discount, shipping, total };
  }, [items, coupon]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
