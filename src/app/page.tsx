import { ProductCard } from '@/components/commerce/product-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const featured = [
  {
    id: '1',
    name: 'Chemise Boubou Dakar',
    priceFcfa: 24500,
    href: '/catalog/chemise-boubou-dakar',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    isNew: true
  },
  {
    id: '2',
    name: 'Robe Wax Lumineuse',
    priceFcfa: 31500,
    href: '/catalog/robe-wax-lumineuse',
    image: 'https://images.unsplash.com/photo-1496747611180-206a5c8c58c6?auto=format&fit=crop&w=800&q=80',
    isPromo: true,
    promoPct: 15
  },
  {
    id: '3',
    name: 'Sac Cuir Saly',
    priceFcfa: 18900,
    href: '/catalog/sac-cuir-saly',
    image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80'
  }
];

export default function HomePage() {
  return (
    <div className="hero-grid">
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.1fr,0.9fr] md:items-center">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-tight text-brand-700">
              Dakar · Mode · Accessoires
            </p>
            <h1 className="text-4xl font-display leading-tight text-night md:text-5xl">
              2M COLLECTION — élégance africaine, énergie sénégalaise.
            </h1>
            <p className="max-w-xl text-lg text-night/75">
              Une sélection premium de vêtements et accessoires pour femmes et hommes, pensée pour le quotidien urbain de Dakar et les occasions qui comptent.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="primary">
                <Link href="/catalog">Découvrir le catalogue</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/catalog?category=promotions">Promotions</Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-night/70">
              <span>🏷️ Prix en FCFA transparents</span>
              <span>🚚 Livraison Dakar & régions</span>
              <span>📱 Paiement Mobile Money (Wave / OM)</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {featured.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex items-center justify-between">
          <h2 className="section-title">Catégories phares</h2>
          <Link href="/catalog" className="text-sm font-semibold text-brand-700">
            Tout voir
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[{ title: 'Hommes', tag: 'Boubous, chemises, vestes' }, { title: 'Femmes', tag: 'Robe wax, ensembles' }, { title: 'Accessoires', tag: 'Sacs, bijoux, ceintures' }].map(
            (item) => (
              <Link
                key={item.title}
                href={`/catalog?category=${item.title.toLowerCase()}`}
                className="card-surface rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-xl font-display text-night">{item.title}</p>
                <p className="text-sm text-night/70">{item.tag}</p>
              </Link>
            )
          )}
        </div>
      </section>
    </div>
  );
}
