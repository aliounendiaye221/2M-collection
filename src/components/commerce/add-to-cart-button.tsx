"use client";

import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import type { Product } from '@/lib/types';

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      priceFcfa: product.priceFcfa,
      image: product.images?.[0],
      quantity: 1
    });
  };

  return (
    <Button onClick={handleAdd}>Ajouter au panier</Button>
  );
}
