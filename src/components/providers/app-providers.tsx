"use client";

import { CartProvider } from '@/hooks/use-cart';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}
