"use client"

import { RetailerNavbar } from "@/components/retailer/RetailerNavbar";
import { useStore } from "@/lib/store";
import { Home, LayoutGrid, ShoppingBag, User, ShoppingCart } from "lucide-react";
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
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-body selection:bg-primary/10">
      <RetailerNavbar />
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-0 sm:px-6 py-6 pb-48">
        {children}
      </main>
      
      {/* Glassmorphism Floating Bottom Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50">
        <nav className="bg-white/80 backdrop-blur-2xl border border-white/40 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.12)] px-8 py-3 flex justify-between items-center relative">
          
          <Link href="/retailer/catalog" className={`flex flex-col items-center gap-1 transition-all ${pathname === '/retailer/catalog' ? 'text-primary' : 'text-slate-400 hover:text-primary/70'}`}>
            <Home className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Home</span>
          </Link>

          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary/70 transition-all">
            <LayoutGrid className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Menu</span>
          </button>

          {/* Elevated Circular Cart Button */}
          <Link href="/retailer/cart" className="relative group flex flex-col items-center -mt-12">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary p-4 rounded-full shadow-2xl shadow-primary/40 text-white flex items-center justify-center relative border-[4px] border-white"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] h-5 w-5 rounded-full flex items-center justify-center border-2 border-white font-black">
                  {cartCount}
                </span>
              )}
            </motion.div>
            <div className="mt-1 text-center bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full border border-white/50 shadow-sm">
               <span className="text-[9px] font-black text-primary uppercase tracking-widest block leading-none">₹{cartTotal.toLocaleString()}</span>
            </div>
          </Link>

          <Link href="/retailer/orders" className={`flex flex-col items-center gap-1 transition-all ${pathname === '/retailer/orders' ? 'text-primary' : 'text-slate-400 hover:text-primary/70'}`}>
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Orders</span>
          </Link>

          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary/70 transition-all">
            <User className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest">Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
