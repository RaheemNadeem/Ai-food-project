'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { MenuItem } from '@/lib/menu';

export type CartLine = {
  id: string;
  name: string;
  price: number; // cents
  qty: number;
};

type CartState = {
  lines: CartLine[];
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  addItem: (item: MenuItem, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'sultan.cart.v1';

function safeParseCart(raw: string | null): CartState {
  if (!raw) return { lines: [] };
  try {
    const parsed = JSON.parse(raw) as CartState;
    if (!parsed?.lines || !Array.isArray(parsed.lines)) return { lines: [] };
    return {
      lines: parsed.lines
        .filter((l) => l && typeof l.id === 'string')
        .map((l) => ({
          id: String(l.id),
          name: String((l as any).name ?? ''),
          price: Number((l as any).price ?? 0),
          qty: Math.max(1, Number((l as any).qty ?? 1))
        }))
    };
  } catch {
    return { lines: [] };
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLines(safeParseCart(localStorage.getItem(STORAGE_KEY)).lines);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines } satisfies CartState));
  }, [lines, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((acc, l) => acc + l.qty, 0);
    const subtotal = lines.reduce((acc, l) => acc + l.qty * l.price, 0);

    return {
      lines,
      count,
      subtotal,
      addItem: (item, qty = 1) => {
        setLines((prev) => {
          const existing = prev.find((l) => l.id === item.id);
          if (existing) {
            return prev.map((l) => (l.id === item.id ? { ...l, qty: l.qty + qty } : l));
          }
          return [...prev, { id: item.id, name: item.name, price: item.price, qty }];
        });
      },
      setQty: (id, qty) => {
        setLines((prev) =>
          prev
            .map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l))
            .filter((l) => l.qty > 0)
        );
      },
      removeItem: (id) => setLines((prev) => prev.filter((l) => l.id !== id)),
      clear: () => setLines([])
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
