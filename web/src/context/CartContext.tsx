import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { getCartTotals, makeLine, MAX_QTY, type CartLine, type CartTotals } from "../lib/pricing";

type CartContextValue = {
  lines: CartLine[];
  totals: CartTotals;
  isOpen: boolean;
  add: (subscription: boolean, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "buildco.cart.v2";

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is CartLine =>
        typeof line === "object" &&
        line !== null &&
        "key" in line &&
        typeof line.key === "string" &&
        "subscription" in line &&
        typeof line.subscription === "boolean" &&
        "qty" in line &&
        typeof line.qty === "number" &&
        line.qty > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable in private mode; the cart still works in memory.
    }
  }, [lines]);

  const add = useCallback((subscription: boolean, qty = 1) => {
    const line = makeLine(subscription, qty);
    setLines((current) => {
      const existing = current.find((item) => item.key === line.key);
      if (existing) {
        return current.map((item) =>
          item.key === line.key ? { ...item, qty: Math.min(MAX_QTY, item.qty + qty) } : item,
        );
      }
      return [...current, line];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((item) => item.key !== key)
        : current.map((item) => (item.key === key ? { ...item, qty: Math.min(MAX_QTY, qty) } : item)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((current) => current.filter((item) => item.key !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const totals = useMemo(() => getCartTotals(lines), [lines]);

  const value = useMemo(
    () => ({ lines, totals, isOpen, add, setQty, remove, clear, open, close }),
    [lines, totals, isOpen, add, setQty, remove, clear, open, close],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
