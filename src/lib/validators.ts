import { z } from 'zod';

export const cartItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  priceFcfa: z.number().nonnegative(),
  image: z.string().url().optional(),
  quantity: z.number().int().positive().max(10),
  size: z.string().optional(),
  color: z.string().optional()
});

export const addressSchema = z.object({
  label: z.string().max(80).optional(),
  city: z.string().min(2),
  zone: z.string().optional(),
  address: z.string().min(5),
  instructions: z.string().max(160).optional(),
  isDefault: z.boolean().optional()
});

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  priceFcfa: z.number().nonnegative(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  stock: z.number().int().nonnegative().optional(),
  isNew: z.boolean().optional(),
  isPromo: z.boolean().optional(),
  promoPct: z.number().int().min(0).max(90).optional(),
  images: z.array(z.string()).optional()
});

export type CartItemInput = z.infer<typeof cartItemSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type ProductInput = z.infer<typeof productSchema>;
