# 2M COLLECTION

E-commerce Next.js (App Router) + Appwrite starter focused on the Senegalese market.

## Stack
- Next.js 15 (App Router, TypeScript, Tailwind)
- Appwrite (Auth, Database, Storage, Functions)
- PWA-ready, ISR/SSR, SEO-first

## Getting started
1) Install deps: `npm install`
2) Copy env: `cp .env.local.example .env.local` and fill Appwrite/Vercel secrets.
3) Run dev server: `npm run dev`

## Env vars
Voir [.env.local.example](.env.local.example) pour les clés requises : endpoints Appwrite, database/bucket IDs, collections (products, categories, orders, users, addresses, promos, shipping_zones), secrets de paiement, admin emails.

## Appwrite collections (suggested)
- products, categories, users, addresses, orders, promo_codes, banners, shipping_zones.
- Buckets: product-images, banners.

## Project structure
- src/app: routes (home, catalog, product, cart, checkout, account, admin placeholders)
- src/components: UI, layout, commerce, providers (CartProvider)
- src/hooks: use-cart (panier persistant localStorage)
- src/lib: Appwrite clients, auth helpers, pricing utils, types/validators
- tailwind/theme: palette Dakar/afro-modern

## Deployment
- Vercel for frontend; set env vars in Vercel dashboard.
- Appwrite self-hosted or cloud; scope API key for server actions.

## Next steps
- Renseigner les IDs de collections Appwrite et brancher les requêtes produits/commandes.
- Étendre le panier pour la synchro compte (sauvegarde backend) et le checkout réel (paiements Wave/OM/Card, webhooks).
- Admin CRUD (produits/commandes/categories) avec revalidation ISR.
- Tests e2e (Playwright) sur parcours achat.
