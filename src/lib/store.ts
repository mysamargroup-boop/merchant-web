
import { create } from 'zustand';
import { Product } from './types';
import { persist } from 'zustand/middleware';

interface CartItem extends Product {
  quantity: number;
}

export interface SavedOrder {
  id: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  total: number;
  savings: number;
  createdAt: string;
}

interface AppState {
  cart: CartItem[];
  wishlist: Product[];
  hasAccess: boolean;
  searchQuery: string;
  isProfileOpen: boolean;
  isSettingsOpen: boolean;
  isCartOpen: boolean;
  isDarkMode: boolean;
  notifications: { id: number; title: string; desc: string; time: string }[];
  orderHistory: SavedOrder[];
  userProfile: {
    name: string;
    businessName: string;
    email: string;
    phone: string;
    gst: string;
  };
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
  setDarkMode: (isDark: boolean) => void;
  setNotifications: (notifications: { id: number; title: string; desc: string; time: string }[]) => void;
  clearNotifications: () => void;
  saveOrder: (order: SavedOrder) => void;
  reorderFromHistory: (orderId: string) => void;
  updateProfile: (profile: Partial<AppState['userProfile']>) => void;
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
      isDarkMode: false,
      notifications: [
        { id: 1, title: "Order Confirmed", desc: "Order #ORD-1001 has been confirmed by the wholesaler.", time: "2 mins ago" },
        { id: 2, title: "Price Drop", desc: "Amul Butter prices reduced for bulk orders!", time: "1 hour ago" },
        { id: 3, title: "New Inventory", desc: "Vadilal Ice Cream fresh stock arrived.", time: "4 hours ago" },
      ],
      orderHistory: [],
      userProfile: {
        name: "Rajesh Kumar",
        businessName: "BharatTrade Wholesale Pvt Ltd",
        email: "rajesh.kumar@bharattrade.in",
        phone: "+91 98765 43210",
        gst: "23AAAAA0000A1Z5",
      },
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
      setDarkMode: (isDark) => set({ isDarkMode: isDark }),
      setNotifications: (notifications) => set({ notifications }),
      clearNotifications: () => set({ notifications: [] }),
      saveOrder: (order) => set((state) => ({
        orderHistory: [order, ...state.orderHistory].slice(0, 50), // Keep last 50 orders
      })),
      reorderFromHistory: (orderId) => {
        const state = get();
        const order = state.orderHistory.find(o => o.id === orderId);
        if (order) {
          set({ cart: order.items, isCartOpen: true });
        }
      },
      updateProfile: (profile) => set((state) => ({
        userProfile: { ...state.userProfile, ...profile }
      })),
    }),
    {
      name: 'app-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        hasAccess: state.hasAccess,
        isDarkMode: state.isDarkMode,
        notifications: state.notifications,
        orderHistory: state.orderHistory,
        userProfile: state.userProfile,
      }),
    }
  )
);
