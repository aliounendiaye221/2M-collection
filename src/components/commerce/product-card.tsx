import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export type ProductCardProps = {
  id: string;
  name: string;
  priceFcfa: number;
  href: string;
  image: string;
  isNew?: boolean;
  isPromo?: boolean;
  promoPct?: number;
};

export function ProductCard({ id, name, priceFcfa, href, image, isNew, isPromo, promoPct }: ProductCardProps) {
  return (
    <Link
      href={href}
      key={id}
      className="group card-surface overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 240px, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {isNew && <Badge>New</Badge>}
          {isPromo && promoPct != null && <Badge tone="promo">-{promoPct}%</Badge>}
        </div>
      </div>
      <div className="p-4 space-y-1">
        <p className="font-medium text-night">{name}</p>
        <p className="text-sm text-night/70">{priceFcfa.toLocaleString('fr-SN')} FCFA</p>
      </div>
    </Link>
  );
}
