import { Button } from '@/components/ui/button';

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.12em] text-brand-700">Checkout</p>
        <h1 className="section-title">Paiement sécurisé</h1>
        <p className="text-night/70">Mobile Money (Wave / Orange Money), carte bancaire ou paiement à la livraison.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.5fr,1fr]">
        <div className="card-surface rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-night">Adresse & livraison</h2>
          <div className="grid gap-3 md:grid-cols-2 text-sm">
            <input className="rounded-xl border border-orange-100 px-3 py-2" placeholder="Nom complet" />
            <input className="rounded-xl border border-orange-100 px-3 py-2" placeholder="Téléphone" />
            <input className="rounded-xl border border-orange-100 px-3 py-2" placeholder="Adresse" />
            <input className="rounded-xl border border-orange-100 px-3 py-2" placeholder="Ville / Zone" />
          </div>
          <div className="space-y-2 text-sm text-night/80">
            <label className="flex items-center gap-2">
              <input type="radio" name="shipping" defaultChecked />
              <span>Dakar express · 2 000 FCFA</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="shipping" />
              <span>Régions · 3 500 FCFA</span>
            </label>
          </div>
          <div className="space-y-2 text-sm text-night/80">
            <p className="font-semibold text-night">Paiement</p>
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" defaultChecked />
              <span>Mobile Money (Wave / OM)</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" />
              <span>Carte bancaire</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="payment" />
              <span>Paiement à la livraison</span>
            </label>
          </div>
          <Button className="w-full">Confirmer et payer</Button>
        </div>
        <div className="card-surface rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-night">Résumé</h2>
          <div className="space-y-2 text-sm text-night/80">
            <div className="flex justify-between"><span>Sous-total</span><span>43 400 FCFA</span></div>
            <div className="flex justify-between"><span>Livraison</span><span>2 000 FCFA</span></div>
            <div className="flex justify-between font-semibold text-night"><span>Total</span><span>45 400 FCFA</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
