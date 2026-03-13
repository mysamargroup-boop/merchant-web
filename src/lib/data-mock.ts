import { Product, Order, Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Dairy', slug: 'dairy' },
  { id: '2', name: 'Ice Cream', slug: 'ice-cream' },
  { id: '3', name: 'Namkeen', slug: 'namkeen' },
  { id: '4', name: 'Sweets', slug: 'sweets' },
  { id: '5', name: 'Beverages', slug: 'beverages' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Amul Taaza Milk (1L)',
    description: 'Fresh homogenized milk for daily use.',
    category: 'Dairy',
    imageUrl: 'https://picsum.photos/seed/milk/600/400',
    mrp: 66,
    wholesalePrice: 62,
    packSize: '12 Packs per Crate',
    moq: 12,
    stock: 50,
    inStock: true,
  },
  {
    id: 'p2',
    name: 'Haldiram Aloo Bhujia (400g)',
    description: 'Crispy spicy potato noodles snack.',
    category: 'Namkeen',
    imageUrl: 'https://picsum.photos/seed/snacks/600/400',
    mrp: 120,
    wholesalePrice: 105,
    packSize: '24 Packets per Box',
    moq: 24,
    stock: 120,
    inStock: true,
  },
  {
    id: 'p3',
    name: 'Vadilal Vanilla Tub (700ml)',
    description: 'Classic vanilla ice cream tub.',
    category: 'Ice Cream',
    imageUrl: 'https://picsum.photos/seed/icecream/600/400',
    mrp: 180,
    wholesalePrice: 155,
    packSize: '8 Tubs per Carton',
    moq: 8,
    stock: 32,
    inStock: true,
  },
  {
    id: 'p4',
    name: 'Frooti Mango (1.2L)',
    description: 'Refreshing mango fruit drink.',
    category: 'Beverages',
    imageUrl: 'https://picsum.photos/seed/mango/600/400',
    mrp: 95,
    wholesalePrice: 82,
    packSize: '12 Bottles per Case',
    moq: 12,
    stock: 60,
    inStock: true,
  },
  {
    id: 'p5',
    name: 'Gulab Jamun (1kg Tin)',
    description: 'Traditional Indian sweet made with milk solids.',
    category: 'Sweets',
    imageUrl: 'https://picsum.photos/seed/sweets/600/400',
    mrp: 250,
    wholesalePrice: 220,
    packSize: '6 Tins per Box',
    moq: 6,
    stock: 18,
    inStock: true,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    retailerId: 'r1',
    retailerName: 'Suresh Kirana Store',
    retailerPhone: '+91 9876543210',
    items: [
      { productId: 'p1', name: 'Amul Taaza Milk (1L)', quantity: 24, price: 62, total: 1488 },
      { productId: 'p2', name: 'Haldiram Aloo Bhujia (400g)', quantity: 48, price: 105, total: 5040 },
    ],
    totalAmount: 6528,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];