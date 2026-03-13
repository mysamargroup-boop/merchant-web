"use client"

import { RetailerNavbar } from "@/components/retailer/RetailerNavbar";
import { useStore } from "@/lib/store";
import { Home, Grid, ShoppingBag, User, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function RetailerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const cart = useStore((state) => state.cart);
  const cartTotal = cart.reduce((acc, item) => acc + (item.wholesalePrice * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f8f6f6] flex flex-col">
      <RetailerNavbar />
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 py-6 pb-32">
        {children}
      </main>
      
      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 px-4 pb-8 pt-3">
        <div className="flex justify-between items-center max-w-screen-sm mx-auto">
          <Link href="/retailer/catalog" className={`flex flex-col items-center gap-1 ${pathname === '/retailer/catalog' ? 'text-primary' : 'text-slate-400'}`}>
            <Home className="h-6 w-6" />
            <span className="text-[10px] font-bold uppercase">Home</span>
          </Link>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <Grid className="h-6 w-6" />
            <span className="text-[10px] font-bold uppercase">Categories</span>
          </button>

          {/* Large Floating Cart Button */}
          <Link href="/retailer/cart" className="relative -top-10 group">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-primary p-5 rounded-full shadow-2xl shadow-primary/40 text-white flex items-center justify-center relative"
            >
              <ShoppingCart className="h-8 w-8" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] h-5 w-5 rounded-full flex items-center justify-center border-2 border-white font-black">
                  {cartCount}
                </span>
              )}
            </motion.div>
            <div className="absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap">
               <span className="text-[10px] font-black text-primary uppercase">Cart (₹{cartTotal.toLocaleString()})</span>
            </div>
          </Link>

          <Link href="/retailer/orders" className={`flex flex-col items-center gap-1 ${pathname === '/retailer/orders' ? 'text-primary' : 'text-slate-400'}`}>
            <ShoppingBag className="h-6 w-6" />
            <span className="text-[10px] font-bold uppercase">Orders</span>
          </Link>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <User className="h-6 w-6" />
            <span className="text-[10px] font-bold uppercase">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}