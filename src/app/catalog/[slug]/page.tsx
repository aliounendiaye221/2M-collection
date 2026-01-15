import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getProductBySlug } from '@/lib/repositories/products';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/commerce/product-card';
import Link from 'next/link';
import { AddToCartButton } from '@/components/commerce/add-to-cart-button';

const fallbackProduct: Product = {
  id: 'fallback',
  name: 'Produit 2M',
  slug: 'produit-2m',
  priceFcfa: 32000,
  description: 'Pièce premium inspirée des tissus africains, confectionnée pour le marché sénégalais.',
  images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'],
  stock: 12,
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['Noir', 'Indigo', 'Ambre']
};

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const fetched = await getProductBySlug(params.slug).catch(() => null);
  const product = fetched || fallbackProduct;
  const image = product.images?.[0] || fallbackProduct.images![0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 grid gap-10 md:grid-cols-2">
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-white shadow-lg">
        <Image src={image} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 480px, 90vw" />
      </div>
      <div className="space-y-6">
        <div className="space-y-2">
          <Badge>{(product.stock ?? 0) > 0 ? 'En stock' : 'Rupture'}</Badge>
          <h1 className="text-3xl font-display text-night">{product.name}</h1>
          {product.description && <p className="text-night/80">{product.description}</p>}
          <p className="text-2xl font-semibold text-night">{product.priceFcfa.toLocaleString('fr-SN')} FCFA</p>
        </div>
        <div className="space-y-3 text-sm text-night/80">
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <span key={size} className="rounded-full bg-white px-3 py-1 shadow-sm">
                  {size}
                </span>
              ))}
            </div>
          )}
          {product.colors && product.colors.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <span key={color} className="rounded-full bg-orange-50 px-3 py-1 shadow-sm">
                  {color}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <AddToCartButton product={product} />
          <Button variant="secondary">Achat rapide</Button>
        </div>
        <div className="rounded-2xl bg-white p-4 text-sm text-night/75 shadow-sm">
          <p>Livraison Dakar: 24-48h · Régions: 3-5j. Paiement Mobile Money, carte ou livraison.</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-night">Recommandés</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[fallbackProduct, fallbackProduct].map((p, idx) => (
              <ProductCard
                key={`${p.id}-${idx}`}
                id={`${p.id}-${idx}`}
                name={p.name}
                priceFcfa={p.priceFcfa}
                href={`/catalog/${p.slug}`}
                image={p.images?.[0] || image}
              />
            ))}
          </div>
          <Link href="/catalog" className="text-sm font-semibold text-brand-700">
            Voir tout le catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
