import { create } from 'zustand';
import { Product } from './types';
import { persist } from 'zustand/middleware';

interface CartItem extends Product {
  quantity: number;
}

interface AppState {
  cart: CartItem[];
  wishlist: Product[];
  hasAccess: boolean;
  searchQuery: string;
  isProfileOpen: boolean;
  isSettingsOpen: boolean;
  isCartOpen: boolean;
  merchantPoints: number;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  grantAccess: (token: string) => boolean;
  setSearchQuery: (query: string) => void;
  setProfileOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setCartOpen: (open: boolean) => void;
  addPoints: (amount: number) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      hasAccess: false,
      searchQuery: '',
      isProfileOpen: false,
      isSettingsOpen: false,
      isCartOpen: false,
      merchantPoints: 1250,
      addToCart: (product, quantity) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
              ),
              isCartOpen: true,
            };
          }
          return { cart: [...state.cart, { ...product, quantity }], isCartOpen: true };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (product) =>
        set((state) => {
          const exists = state.wishlist.some((item) => item.id === product.id);
          if (exists) {
            return { wishlist: state.wishlist.filter((item) => item.id !== product.id) };
          }
          return { wishlist: [...state.wishlist, product] };
        }),
      isInWishlist: (productId) => get().wishlist.some((item) => item.id === productId),
      grantAccess: (token) => {
        if (token === 'RETAIL2024') {
          set({ hasAccess: true });
          return true;
        }
        return false;
      },
      setSearchQuery: (query) => set({ searchQuery: query }),
      setProfileOpen: (open) => set({ isProfileOpen: open }),
      setSettingsOpen: (open) => set({ isSettingsOpen: open }),
      setCartOpen: (open) => set({ isCartOpen: open }),
      addPoints: (amount) => set((state) => ({ merchantPoints: state.merchantPoints + amount })),
    }),
    {
      name: 'app-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        hasAccess: state.hasAccess,
        merchantPoints: state.merchantPoints,
      }),
    }
  )
);
