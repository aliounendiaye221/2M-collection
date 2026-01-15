"use client";

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { cartItemSchema } from '@/lib/validators';
import type { CartItem } from '@/lib/types';
import { computeTotals } from '@/lib/pricing';

const STORAGE_KEY = 'cart-2m-collection';

type CartContextValue = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, quantity: number) => void;
  clear: () => void;
  totals: { subtotal: number; shippingFee: number; discountFixed: number; total: number };
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const validated = parsed.map((i) => cartItemSchema.parse(i));
          setItems(validated);
        }
      } catch (err) {
        console.warn('cart parse error', err);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.productId === item.productId && p.size === item.size && p.color === item.color);
      if (existing) {
        return prev.map((p) =>
          p === existing ? { ...p, quantity: Math.min(p.quantity + item.quantity, 10) } : p
        );
      }
      return [...prev, item];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((p) => p.productId !== productId));
  };

  const updateQty = (productId: string, quantity: number) => {
    setItems((prev) => prev.map((p) => (p.productId === productId ? { ...p, quantity: Math.max(1, Math.min(quantity, 10)) } : p)));
  };

  const clear = () => setItems([]);

  const totals = useMemo(() => computeTotals(items.map((i) => ({ priceFcfa: i.priceFcfa, qty: i.quantity })), 2000, 0), [items]);

  const value: CartContextValue = { items, addItem, removeItem, updateQty, clear, totals };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
