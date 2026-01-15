# Guide de déploiement complet – 2M COLLECTION
## Étapes à suivre (copier-coller les commandes)

### 1. Initialiser Git et pousser sur GitHub

**Dans ton terminal PowerShell :**

```powershell
# Se placer dans le dossier du projet
cd "c:\Users\aliou\2M Collection"

# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit: 2M Collection e-commerce platform"

# Créer un repo sur GitHub via le navigateur ou CLI
# Option A: Via navigateur - va sur github.com/new et crée un repo "2m-collection"
# Option B: Via GitHub CLI (si installé):
# gh repo create 2m-collection --public --source=. --remote=origin --push
```

**Après avoir créé le repo sur GitHub :**

```powershell
# Lier le repo local au repo GitHub (remplace TON_USERNAME par ton nom d'utilisateur GitHub)
git remote add origin https://github.com/TON_USERNAME/2m-collection.git

# Pousser le code
git branch -M main
git push -u origin main
```

---

### 2. Créer le fichier .env.local avec tes valeurs Appwrite

**Créer le fichier `.env.local` à la racine du projet avec ce contenu (remplis les valeurs) :**

```env
# Backend Appwrite
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=ton_project_id_ici
APPWRITE_API_KEY=ta_cle_api_serveur_ici
APPWRITE_DATABASE_ID=ton_database_id_ici
APPWRITE_BUCKET_PRODUCTS=ton_bucket_id_ici

# Collections Appwrite (IDs récupérés depuis ta console)
APPWRITE_COLLECTION_PRODUCTS=products_collection_id
APPWRITE_COLLECTION_CATEGORIES=categories_collection_id
APPWRITE_COLLECTION_ORDERS=orders_collection_id
APPWRITE_COLLECTION_USERS=users_collection_id
APPWRITE_COLLECTION_ADDRESSES=addresses_collection_id
APPWRITE_COLLECTION_PROMOS=promos_collection_id
APPWRITE_COLLECTION_SHIPPING_ZONES=shipping_zones_collection_id

# Fonction Appwrite (optionnel)
APPWRITE_FUNCTION_ORDER_ID=

# Secrets paiement (génère des secrets aléatoires pour l'instant)
PAYMENT_WAVE_SECRET=secret_wave_a_generer
PAYMENT_OM_SECRET=secret_om_a_generer
REVALIDATE_SECRET=secret_revalidate_a_generer

# Emails admin (séparés par des virgules)
ADMIN_EMAILS=ton@email.com,admin@example.com

# Frontend public
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=ton_project_id_ici
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

**Tester en local :**

```powershell
npm install
npm run build
npm run dev
```

---

### 3. Déployer sur Vercel

**Option A : Via l'interface web Vercel (recommandé)**

1. Va sur [vercel.com](https://vercel.com) et connecte-toi
2. Clique sur "Add New Project"
3. Importe ton repo GitHub "2m-collection"
4. Vercel détecte automatiquement Next.js
5. Avant de déployer, ajoute les variables d'environnement :
   - Clique sur "Environment Variables"
   - Copie chaque ligne de ton `.env.local` (sauf `NEXT_PUBLIC_BASE_URL`)
   - Pour `NEXT_PUBLIC_BASE_URL`, mets l'URL Vercel (ex: `https://2m-collection.vercel.app`)
6. Clique sur "Deploy"

**Option B : Via Vercel CLI**

```powershell
# Installer Vercel CLI globalement
npm install -g vercel

# Se connecter
vercel login

# Lier le projet
cd "c:\Users\aliou\2M Collection"
vercel link

# Ajouter les variables d'environnement (remplace les valeurs)
vercel env add APPWRITE_ENDPOINT production
# Coller: https://cloud.appwrite.io/v1

vercel env add APPWRITE_PROJECT_ID production
# Coller: ton_project_id

vercel env add APPWRITE_API_KEY production
# Coller: ta_cle_api

vercel env add APPWRITE_DATABASE_ID production
# Coller: ton_database_id

vercel env add APPWRITE_BUCKET_PRODUCTS production
# Coller: ton_bucket_id

vercel env add APPWRITE_COLLECTION_PRODUCTS production
vercel env add APPWRITE_COLLECTION_CATEGORIES production
vercel env add APPWRITE_COLLECTION_ORDERS production
vercel env add APPWRITE_COLLECTION_USERS production
vercel env add APPWRITE_COLLECTION_ADDRESSES production
vercel env add APPWRITE_COLLECTION_PROMOS production
vercel env add APPWRITE_COLLECTION_SHIPPING_ZONES production

vercel env add PAYMENT_WAVE_SECRET production
vercel env add PAYMENT_OM_SECRET production
vercel env add REVALIDATE_SECRET production
vercel env add ADMIN_EMAILS production

vercel env add NEXT_PUBLIC_APPWRITE_ENDPOINT production
# Coller: https://cloud.appwrite.io/v1

vercel env add NEXT_PUBLIC_APPWRITE_PROJECT_ID production
# Coller: ton_project_id

vercel env add NEXT_PUBLIC_BASE_URL production
# Coller: https://ton-projet.vercel.app (l'URL sera fournie après le premier déploiement)

# Déployer en production
vercel --prod
```

---

### 4. Configuration Appwrite finale

**Dans ta console Appwrite :**

1. **Ajouter le domaine Vercel aux plateformes autorisées :**
   - Va dans Settings > Platforms
   - Ajoute une "Web App" avec le hostname Vercel : `ton-projet.vercel.app`

2. **Vérifier les permissions des collections :**
   - Products/Categories : lecture publique (role: `any`)
   - Orders/Addresses : lecture/écriture restreintes à l'owner (`user:$userId`)
   - Admin : accès complet pour le rôle admin

3. **Tester les endpoints :**
   - Liste produits : `https://cloud.appwrite.io/v1/databases/[DB_ID]/collections/[PRODUCTS_ID]/documents`
   - Devrait retourner les produits si permissions OK

---

### 5. Vérifications post-déploiement

**Teste ton site déployé :**

```powershell
# Si tu as utilisé Vercel CLI, l'URL sera affichée
# Sinon, va sur vercel.com/dashboard pour voir l'URL

# Teste les pages :
# - Page d'accueil : https://ton-projet.vercel.app
# - Catalogue : https://ton-projet.vercel.app/catalog
# - Panier : https://ton-projet.vercel.app/cart
```

**Vérifier les logs Vercel :**
- Va sur le dashboard Vercel > ton projet > Deployments > latest > Function Logs
- Regarde s'il y a des erreurs Appwrite

---

### 6. Déploiements futurs

**Après chaque modification :**

```powershell
cd "c:\Users\aliou\2M Collection"

# Ajouter les changements
git add .

# Commit
git commit -m "Description de tes changements"

# Pousser sur GitHub
git push

# Vercel déploiera automatiquement !
```

---

### Aide-mémoire des commandes importantes

```powershell
# Développement local
npm run dev          # Lance le serveur de dev
npm run build        # Build de production
npm run lint         # Vérifier le code

# Git
git status           # Voir l'état des fichiers
git add .            # Ajouter tous les fichiers
git commit -m "msg"  # Créer un commit
git push             # Pousser sur GitHub

# Vercel
vercel               # Déploiement preview
vercel --prod        # Déploiement production
vercel logs          # Voir les logs
vercel env ls        # Lister les variables d'env
```

---

### Problèmes courants

**Erreur "Missing APPWRITE_PROJECT_ID" :**
- Vérifie que les variables sont bien ajoutées sur Vercel
- Relance un déploiement après ajout des variables

**Erreur 401 Appwrite :**
- Vérifie que le domaine Vercel est ajouté dans Appwrite > Platforms
- Vérifie que l'API key a les bonnes permissions

**Build failed sur Vercel :**
- Vérifie `npm run build` en local
- Regarde les logs Vercel pour identifier l'erreur

---

### Support

- Appwrite Docs : https://appwrite.io/docs
- Vercel Docs : https://vercel.com/docs
- Next.js Docs : https://nextjs.org/docs
