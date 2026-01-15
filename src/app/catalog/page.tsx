import { ProductCard } from '@/components/commerce/product-card';
import { listProducts } from '@/lib/repositories/products';

const mockProducts = new Array(6).fill(null).map((_, idx) => ({
  id: `p-${idx}`,
  name: `Pièce essentielle ${idx + 1}`,
  priceFcfa: 20000 + idx * 1500,
  href: `/catalog/produit-${idx + 1}`,
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
}));

export default async function CatalogPage({ searchParams }: { searchParams?: { category?: string } }) {
  const category = searchParams?.category;
  let products = mockProducts;
  try {
    const fromDb = await listProducts({ category: category || undefined, limit: 12 });
    if (fromDb.length) {
      products = fromDb.map((p) => ({
        id: p.id,
        name: p.name,
        priceFcfa: p.priceFcfa,
        href: `/catalog/${p.slug}`,
        image: p.images?.[0] || mockProducts[0].image,
        isNew: p.isNew,
        isPromo: p.isPromo,
        promoPct: p.promoPct
      }));
    }
  } catch (err) {
    console.warn('catalog fallback to mock', err);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.15em] text-brand-700">Catalogue</p>
          <h1 className="section-title">Sélection 2M COLLECTION</h1>
          <p className="text-night/70">Filtrez par catégorie, couleur, taille et promos.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm text-night/70">
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">Nouveautés</span>
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">Promos</span>
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">Stock disponible</span>
        </div>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}
