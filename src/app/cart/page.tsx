"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';

export default function CartPage() {
  const { items, removeItem, updateQty, totals } = useCart();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="section-title">Panier</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-4">
          {items.length === 0 && (
            <div className="rounded-2xl bg-white p-6 text-night/70 shadow-sm">
              Votre panier est vide. Découvrez nos nouveautés et promos.
            </div>
          )}
          {items.map((item) => (
            <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
              <div>
                <p className="font-medium text-night">{item.name}</p>
                <p className="text-sm text-night/70">{item.priceFcfa.toLocaleString('fr-SN')} FCFA</p>
                <div className="text-xs text-night/60 space-x-2">
                  {item.size && <span>Taille {item.size}</span>}
                  {item.color && <span>Couleur {item.color}</span>}
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center rounded-full border border-orange-100 bg-white">
                  <button
                    className="px-3 py-1"
                    onClick={() => updateQty(item.productId, Math.max(1, item.quantity - 1))}
                    aria-label="Diminuer la quantité"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-night font-semibold">{item.quantity}</span>
                  <button
                    className="px-3 py-1"
                    onClick={() => updateQty(item.productId, item.quantity + 1)}
                    aria-label="Augmenter la quantité"
                  >
                    +
                  </button>
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeItem(item.productId)}>
                  Retirer
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="card-surface rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-night">Récapitulatif</h2>
          <div className="space-y-2 text-sm text-night/80">
            <div className="flex justify-between"><span>Sous-total</span><span>{totals.subtotal.toLocaleString('fr-SN')} FCFA</span></div>
            <div className="flex justify-between"><span>Livraison (estimée)</span><span>{totals.shippingFee.toLocaleString('fr-SN')} FCFA</span></div>
            <div className="flex justify-between font-semibold text-night"><span>Total</span><span>{totals.total.toLocaleString('fr-SN')} FCFA</span></div>
          </div>
          {items.length === 0 ? (
            <Button className="w-full" disabled>
              Panier vide
            </Button>
          ) : (
            <Button asChild className="w-full">
              <Link href="/checkout">Passer au paiement</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
