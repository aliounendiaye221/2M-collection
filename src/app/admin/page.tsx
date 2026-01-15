export default function AdminPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 space-y-4">
      <p className="text-sm uppercase tracking-[0.12em] text-brand-700">Admin</p>
      <h1 className="section-title">Dashboard Appwrite</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {[{ title: 'Produits', detail: 'CRUD, stocks, promos' }, { title: 'Commandes', detail: 'Suivi, statuts, paiements' }, { title: 'Utilisateurs', detail: 'Rôles, adresses' }, { title: 'Bannières', detail: 'Homepage, collections' }].map(
          (card) => (
            <div key={card.title} className="card-surface rounded-2xl p-5">
              <p className="text-lg font-semibold text-night">{card.title}</p>
              <p className="text-sm text-night/70">{card.detail}</p>
            </div>
          )
        )}
      </div>
      <p className="text-sm text-night/70">Protéger cette section via middleware + rôle admin Appwrite.</p>
    </div>
  );
}
