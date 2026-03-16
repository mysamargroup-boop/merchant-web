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
    name: 'Amul Cup Vanilla Royale',
    brand: 'Amul Dairy',
    description: 'Real Vanilla Real Ice Cream for those who believe in pure Ice Cream. Made from fresh milk with 13% fat content.',
    category: 'Ice Cream Tubs',
    imageUrl: '/images/products/amul-vanilla-ice-cream-official.jpg',
    mrp: 210,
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
    name: 'Amul Taaza Homogenised Toned Milk (1L)',
    brand: 'Amul Dairy',
    description: 'Virtually Zero Bacteria. No Powder or Water added. No Preservatives or Chemicals added. Best quality milk from Gujarat.',
    category: 'Dairy & Milk',
    imageUrl: '/images/products/amul-taaza-milk-official.jpg',
    mrp: 75,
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
    name: 'Amul Pasteurised Butter (500g)',
    brand: 'Amul Dairy',
    description: 'Amul Butter (Made of pure milk FAT). Utterly Butterly Delicious taste of Amul Butter is must on breakfast table of almost every Indian Household.',
    category: 'Butter & Ghee',
    imageUrl: '/images/products/amul-butter-official.jpg',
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
    name: 'Amul Fresh Malai Paneer (200g)',
    brand: 'Amul Dairy',
    description: 'India’s most protein packed paneer!!! Enjoy 20% protein per portion. Fresh and healthy malai paneer.',
    category: 'Paneer & Cheese',
    imageUrl: '/images/products/amul-paneer-official.jpg',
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
