import { BRAND } from "../data/catalog";

export const SHIPPING_FEE = 30_000;
export const FREE_SHIPPING_THRESHOLD = 200_000;
export const MAX_QTY = 20;

export type CartLine = {
  key: string;
  subscription: boolean;
  qty: number;
};

export function formatVnd(value: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getUnitPrice(): number {
  return BRAND.boxPrice;
}

export function makeLine(subscription: boolean, qty = 1): CartLine {
  return { key: subscription ? "sub" : "once", subscription, qty };
}

export function getLinesSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + getUnitPrice() * line.qty, 0);
}

/**
 * Shipping is charged by this function only. The free-shipping bar imports the
 * same function, so the threshold shown and the amount billed cannot drift.
 */
export function getShipping(lines: CartLine[], method: "standard" | "pickup" = "standard"): number {
  if (lines.length === 0 || method === "pickup") return 0;
  return getLinesSubtotal(lines) >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}

export function getFreeShippingRemaining(lines: CartLine[]): number {
  if (lines.length === 0) return 0;
  return Math.max(0, FREE_SHIPPING_THRESHOLD - getLinesSubtotal(lines));
}

export type CartTotals = {
  subtotal: number;
  shipping: number;
  total: number;
  itemCount: number;
};

export function getCartTotals(lines: CartLine[]): CartTotals {
  const subtotal = getLinesSubtotal(lines);
  const shipping = getShipping(lines);
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    itemCount: lines.reduce((sum, line) => sum + line.qty, 0),
  };
}
