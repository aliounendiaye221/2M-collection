"use client";

import Link from 'next/link';
import { ShoppingBag, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';

const links = [
  { href: '/catalog?category=hommes', label: 'Hommes' },
  { href: '/catalog?category=femmes', label: 'Femmes' },
  { href: '/catalog?category=accessoires', label: 'Accessoires' },
  { href: '/catalog?category=nouveautes', label: 'Nouveautés' },
  { href: '/catalog?category=promotions', label: 'Promotions' }
];

export function Header() {
  const { items } = useCart();
  const qty = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur border-b border-orange-100">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="md:hidden">
            <Menu className="h-5 w-5" aria-hidden />
          </Button>
          <Link href="/" className="text-lg font-display tracking-tight text-night">
            2M COLLECTION
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-4 text-sm text-night/80">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-night font-medium">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 rounded-full border border-orange-100 bg-white px-3 py-1.5 text-sm text-night/70">
            <Search className="h-4 w-4" aria-hidden />
            <input
              className="w-44 bg-transparent outline-none placeholder:text-night/50"
              placeholder="Rechercher..."
              aria-label="Recherche rapide"
            />
          </div>
          <Button asChild variant="primary" size="sm">
            <Link href="/cart" className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden />
              <span>Panier</span>
              {qty > 0 && (
                <span className="ml-1 rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-night">
                  {qty}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
