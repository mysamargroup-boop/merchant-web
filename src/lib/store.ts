import { create } from 'zustand';
import { Product } from './types';
import { persist } from 'zustand/middleware';

interface CartItem extends Product {
  quantity: number;
}

interface AppState {
  cart: CartItem[];
  hasAccess: boolean;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  grantAccess: (token: string) => boolean;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      cart: [],
      hasAccess: false,
      addToCart: (product, quantity) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
              ),
            };
          }
          return { cart: [...state.cart, { ...product, quantity }] };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        })),
      clearCart: () => set({ cart: [] }),
      grantAccess: (token) => {
        if (token === 'RETAIL2024') {
          set({ hasAccess: true });
          return true;
        }
        return false;
      },
    }),
    {
      name: 'app-storage',
    }
  )
);