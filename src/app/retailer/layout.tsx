"use client"

import { RetailerNavbar } from "@/components/retailer/RetailerNavbar";
import { useStore } from "@/lib/store";
import { Home, LayoutGrid, ShoppingBag, User, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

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
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-body selection:bg-primary/10">
      <RetailerNavbar />
      
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-0 sm:px-6 py-6 pb-40">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      
      {/* Glassmorphism Floating Bottom Nav - Mobile Only */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 lg:hidden">
        <nav className="bg-white/80 backdrop-blur-2xl border border-white/60 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.12)] px-6 py-2.5 flex justify-between items-center relative">
          
          <Link href="/retailer/catalog" className={`flex flex-col items-center gap-1 transition-all flex-1 ${pathname === '/retailer/catalog' ? 'text-orange-500' : 'text-slate-400 hover:text-orange-400'}`}>
            <Home className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Home</span>
          </Link>

          <Link href="/retailer/catalog" className="flex flex-col items-center gap-1 text-slate-400 hover:text-orange-400 transition-all flex-1">
            <LayoutGrid className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Menu</span>
          </Link>

          {/* Elevated Circular Cart Button */}
          <Link href="/retailer/cart" className="relative group flex flex-col items-center -mt-12 px-2">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-full shadow-2xl shadow-orange-300 text-white flex items-center justify-center relative border-[4px] border-white"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center border-2 border-white font-black">
                  {cartCount}
                </span>
              )}
            </motion.div>
            <div className="mt-1.5 text-center bg-white/90 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/50 shadow-sm">
               <span className="text-[8px] font-black text-orange-600 uppercase tracking-widest block leading-none">₹{cartTotal.toLocaleString()}</span>
            </div>
          </Link>

          <Link href="/retailer/orders" className={`flex flex-col items-center gap-1 transition-all flex-1 ${pathname === '/retailer/orders' ? 'text-orange-500' : 'text-slate-400 hover:text-orange-400'}`}>
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Orders</span>
          </Link>

          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-orange-400 transition-all flex-1">
            <User className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
}