import { Query } from 'appwrite';
import { getServerServices } from '@/lib/appwrite-server';
import { productSchema } from '@/lib/validators';
import type { Product } from '@/lib/types';

const dbId = process.env.APPWRITE_DATABASE_ID;
const productsId = process.env.APPWRITE_COLLECTION_PRODUCTS;

function ensureEnv() {
  if (!dbId || !productsId) {
    throw new Error('APPWRITE_DATABASE_ID or APPWRITE_COLLECTION_PRODUCTS manquant');
  }
}

export async function listProducts({ category, limit = 12 }: { category?: string; limit?: number } = {}): Promise<Product[]> {
  ensureEnv();
  const { databases } = getServerServices();
  const queries = [Query.limit(limit), Query.orderDesc('$createdAt')];
  if (category) queries.push(Query.equal('category', category));
  const res = await databases.listDocuments(dbId!, productsId!, queries);
  return res.documents.map((doc) => productSchema.parse({ ...doc, id: doc.$id }));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  ensureEnv();
  const { databases } = getServerServices();
  const res = await databases.listDocuments(dbId!, productsId!, [Query.equal('slug', slug), Query.limit(1)]);
  const doc = res.documents[0];
  if (!doc) return null;
  return productSchema.parse({ ...doc, id: doc.$id });
}
