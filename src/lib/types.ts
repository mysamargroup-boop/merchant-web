export type UserRole = 'ADMIN' | 'RETAILER';

export interface User {
  id: string;
  name: string;
  phone: string;
  shopName?: string;
  role: UserRole;
  address?: string;
}

export interface PricingTier {
  range: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
  mrp: number;
  wholesalePrice: number;
  packSize: string;
  moq: number;
  stock: number;
  inStock: boolean;
  brand?: string;
  shelfLife?: string;
  storage?: string;
  margin?: string;
  pricingTiers?: PricingTier[];
  tags?: string[];
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'DISPATCHED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  retailerId: string;
  retailerName: string;
  retailerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  emoji?: string;
}