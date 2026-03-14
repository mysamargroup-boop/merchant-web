import { Product, Order, Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Dairy & Milk', slug: 'dairy', emoji: '🥛' },
  { id: '2', name: 'Butter & Ghee', slug: 'butter', emoji: '🧈' },
  { id: '3', name: 'Ice Cream Tubs', slug: 'ice-cream', emoji: '🍦' },
  { id: '4', name: 'Paneer & Cheese', slug: 'cheese', emoji: '🧀' },
  { id: '5', name: 'Beverages', slug: 'beverages', emoji: '🥤' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Amul Vanilla Gold - Premium Vanilla Ice Cream (5L Pack)',
    brand: 'Amul Dairy',
    description: 'Amul Vanilla Gold is a rich, creamy premium vanilla ice cream made from pure milk. Perfect for bulk retail or catering services. High shelf-life and consistent quality.',
    category: 'Ice Cream Tubs',
    imageUrl: 'https://picsum.photos/seed/icecream/800/800',
    mrp: 550,
    wholesalePrice: 430,
    packSize: '5 Litres',
    shelfLife: '9 Months',
    storage: 'Below -18°C',
    margin: 'Up to 22% Margin',
    moq: 5,
    stock: 120,
    inStock: true,
    pricingTiers: [
      { range: '1-10 Units', price: 450 },
      { range: '11-50 Units', price: 440 },
      { range: '50+ Units', price: 430 },
    ]
  },
  {
    id: 'p2',
    name: 'Amul Taaza Homogenized Toned Milk (1L)',
    brand: 'Amul Dairy',
    description: 'Fresh homogenized toned milk, perfect for daily household consumption and tea/coffee.',
    category: 'Dairy & Milk',
    imageUrl: 'https://picsum.photos/seed/milk/800/800',
    mrp: 72,
    wholesalePrice: 66,
    packSize: '12 Packs per Crate',
    shelfLife: '180 Days (UHT)',
    storage: 'Dry & Cool Place',
    margin: '8% Margin',
    moq: 12,
    stock: 500,
    inStock: true,
    pricingTiers: [
      { range: '1-5 Crates', price: 68 },
      { range: '6-20 Crates', price: 67 },
      { range: '20+ Crates', price: 66 },
    ]
  },
  {
    id: 'p3',
    name: 'Amul Pasteurized Butter (500g)',
    brand: 'Amul Dairy',
    description: 'The classic Utterly Butterly Delicious Amul Butter. Made from pure milk fat.',
    category: 'Butter & Ghee',
    imageUrl: 'https://picsum.photos/seed/butter/800/800',
    mrp: 285,
    wholesalePrice: 265,
    packSize: '20 Packs per Case',
    shelfLife: '12 Months',
    storage: 'Refrigerated (4°C)',
    margin: '7% Margin',
    moq: 20,
    stock: 200,
    inStock: true,
    pricingTiers: [
      { range: '1-5 Cases', price: 270 },
      { range: '6+ Cases', price: 265 },
    ]
  },
  {
    id: 'p4',
    name: 'Amul Malai Paneer Block (200g)',
    brand: 'Amul Dairy',
    description: 'Soft and creamy malai paneer, rich in protein and calcium.',
    category: 'Paneer & Cheese',
    imageUrl: 'https://picsum.photos/seed/paneer/800/800',
    mrp: 95,
    wholesalePrice: 84,
    packSize: '50 Packs per Box',
    shelfLife: '6 Months',
    storage: 'Below 0°C',
    margin: '12% Margin',
    moq: 10,
    stock: 300,
    inStock: true,
    pricingTiers: [
      { range: '10-50 Packs', price: 88 },
      { range: '51+ Packs', price: 84 },
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    retailerId: 'r1',
    retailerName: 'Suresh Kirana Store',
    retailerPhone: '+91 9876543210',
    items: [
      { productId: 'p1', name: 'Amul Vanilla Gold', quantity: 10, price: 450, total: 4500 },
    ],
    totalAmount: 4500,
    status: 'CONFIRMED',
    createdAt: '2024-03-20T10:00:00.000Z',
    updatedAt: '2024-03-20T10:00:00.000Z',
  }
];
