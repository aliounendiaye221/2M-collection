export type Currency = 'XOF';

export type Product = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  priceFcfa: number;
  currency?: Currency;
  category?: string;
  tags?: string[];
  sizes?: string[];
  colors?: string[];
  stock?: number;
  isNew?: boolean;
  isPromo?: boolean;
  promoPct?: number;
  images?: string[];
};

export type CartItem = {
  productId: string;
  name: string;
  priceFcfa: number;
  image?: string;
  quantity: number;
  size?: string;
  color?: string;
};

export type Address = {
  id: string;
  label?: string;
  city: string;
  zone?: string;
  address: string;
  instructions?: string;
  isDefault?: boolean;
};

export type OrderStatus = 'pending' | 'paid' | 'delivering' | 'delivered' | 'canceled';

export type Order = {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount?: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'wave' | 'om' | 'card' | 'cod';
  shippingZone?: string;
};
