import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-orange-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-display text-night">2M COLLECTION</p>
          <p className="text-sm text-night/70">Mode africaine contemporaine, pensée à Dakar.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-night/70">
          <Link href="/catalog">Catalogue</Link>
          <Link href="/account">Compte</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/checkout">Checkout</Link>
        </div>
      </div>
    </footer>
  );
}
