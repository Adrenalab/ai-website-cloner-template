"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { products, type Product } from "./content";

type Line = { product: Product; qty: number };
type BagState = {
  lines: Line[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  remove: (id: string) => void;
};

const BagContext = createContext<BagState | null>(null);

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);

  const add = useCallback((id: string) => {
    setItems((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 }));
    setOpen(true);
  }, []);
  const remove = useCallback((id: string) => {
    setItems((s) => {
      const next = { ...s };
      delete next[id];
      return next;
    });
  }, []);

  const value = useMemo<BagState>(() => {
    const lines = Object.entries(items).flatMap(([id, qty]) => {
      const product = products.find((p) => p.id === id);
      return product ? [{ product, qty }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      open,
      setOpen,
      add,
      remove,
    };
  }, [items, open, add, remove]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside BagProvider");
  return ctx;
}

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
