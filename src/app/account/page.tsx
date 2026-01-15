export default function AccountPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.12em] text-brand-700">Compte</p>
        <h1 className="section-title">Espace client</h1>
        <p className="text-night/70">Historique de commandes, adresses, préférences.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card-surface rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-night">Profil</h2>
          <p className="text-sm text-night/70">Connectez-vous pour synchroniser votre panier et vos commandes.</p>
        </div>
        <div className="card-surface rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-night">Commandes</h2>
          <p className="text-sm text-night/70">Historique, statuts et suivis.</p>
        </div>
      </div>
    </div>
  );
}
