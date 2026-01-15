# Guide deploiement bout-a-bout (2M COLLECTION)

## 1. Prerequis
- Compte Appwrite (cloud ou self-host) avec acces console et cle API serveur.
- Compte Vercel connecte a GitHub (ou autre repo Git).
- Node 18+ local pour tester.

## 2. Setup Appwrite
1) Creer un projet Appwrite.
2) Creer une base de donnees et noter `APPWRITE_DATABASE_ID`.
3) Creer les collections suivantes (avec indexes et permissions):
   - `products`: name, slug (unique), description, price_fcfa (int), category, tags[], sizes[], colors[], stock, is_new, is_promo, promo_pct, images[], status (draft/published), featured. Index: unique slug; text (name, tags); category; status.
   - `categories`: name, slug, order, icon, active. Index: unique slug.
   - `orders`: userId, items[{productId,name,price,qty,size,color}], subtotal, shipping_fee, discount, total, status, payment_method, shipping_zone, tracking, history[], billing_address_id, shipping_address_id. Index: userId; status.
   - `users`: userId (Appwrite), full_name, phone, default_address_id.
   - `addresses`: userId, label, city, zone, address, instructions, is_default. Index: userId.
   - `promo_codes`: code, type (percent/fixed), value, min_total, expires_at, usage_limit, usage_count, active. Index: unique code.
   - `shipping_zones`: name, fee, eta, active.
4) Buckets Storage: `product-images` (note `APPWRITE_BUCKET_PRODUCTS`).
5) Fonctions (optionnel): ex. `order-status` pour logique paiement. Note son ID `APPWRITE_FUNCTION_ORDER_ID`.
6) Permissions (principes):
   - products/categories: lecture publique sur status=published (via regles/roles).
   - orders/addresses: lecture/ecriture restreintes a owner (userId). Admin role pour CRUD global.

## 3. Variables d'environnement (local et Vercel)
Copier `.env.local.example` vers `.env.local` et remplir:
- Backend: `APPWRITE_ENDPOINT`, `APPWRITE_PROJECT_ID`, `APPWRITE_API_KEY`, `APPWRITE_DATABASE_ID`, `APPWRITE_BUCKET_PRODUCTS`, `APPWRITE_COLLECTION_PRODUCTS`, `APPWRITE_COLLECTION_CATEGORIES`, `APPWRITE_COLLECTION_ORDERS`, `APPWRITE_COLLECTION_USERS`, `APPWRITE_COLLECTION_ADDRESSES`, `APPWRITE_COLLECTION_PROMOS`, `APPWRITE_COLLECTION_SHIPPING_ZONES`, `APPWRITE_FUNCTION_ORDER_ID`, `PAYMENT_WAVE_SECRET`, `PAYMENT_OM_SECRET`, `REVALIDATE_SECRET`, `ADMIN_EMAILS`.
- Frontend: `NEXT_PUBLIC_APPWRITE_ENDPOINT`, `NEXT_PUBLIC_APPWRITE_PROJECT_ID`, `NEXT_PUBLIC_BASE_URL`.
Renseigner les memes variables dans Vercel (Production + Preview).

## 4. Tests locaux
```
npm install
npm run dev
npm run lint
```

## 5. Deploiement Vercel
1) Connecter le repo GitHub a Vercel, choisir framework Next.js.
2) Root: `.` ; Build: `npm run build` ; Output: `.next` (par defaut).
3) Ajouter les variables d'environnement dans Project Settings > Environment Variables.
4) Deployer. Les pages ISR/SSR fonctionnent; la route `api/revalidate` utilise `REVALIDATE_SECRET`.

## 6. CI/CD GitHub (optionnel)
Workflow simple `.github/workflows/ci.yml`:
```
name: CI
on: [push, pull_request]
jobs:
  lint-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```
Vercel deployera automatiquement sur push si le projet est lie.

## 7. Auth et admin
- Protege `/admin` via middleware Next: verifier cookie session Appwrite + role admin (emails listes dans `ADMIN_EMAILS` ou champ role dans collection users).
- Cote client: utiliser SDK Appwrite (voir `src/lib/appwrite-client.ts`).
- Cote serveur: utiliser API key via `src/lib/appwrite-server.ts` pour operations admin.

## 8. Commandes et paiement
- Implementer une server action ou route handler pour creer une commande (collection orders) a partir du panier.
- Webhook `api/webhook/payment`: verifier `PAYMENT_WAVE_SECRET`/`PAYMENT_OM_SECRET`, mettre a jour `orders.status`, appeler revalidation (`api/revalidate`).
- Calculs totaux utilitaire: voir `src/lib/pricing.ts`.

## 9. PWA et assets
- `public/manifest.json` deja en place. Ajouter un service worker si besoin (cache offline) dans `public/` + config dans `next.config.js` via plugin PWA si souhaité.
- `next.config.js` contient les remotePatterns pour Appwrite Storage.

## 10. Checklist finale
- Env var renseignees (local + Vercel).
- Collections/index/bucket crees dans Appwrite.
- Build OK: `npm run build`.
- Deploiement Vercel OK (preview puis prod).
- Admin protege et secrets webhook en place.
