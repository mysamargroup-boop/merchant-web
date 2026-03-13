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
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-body">
      <RetailerNavbar />
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 sm:px-6 py-8 pb-32">
        {children}
      </main>
      
      {/* Modern Floating Bottom Navigation */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[94%] max-w-md z-50">
        <nav className="bg-white/80 backdrop-blur-3xl border border-white/40 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.08)] px-6 py-2.5 flex justify-between items-center relative overflow-visible">
          
          <Link href="/retailer/catalog" className={`flex flex-col items-center gap-0.5 transition-all ${pathname === '/retailer/catalog' ? 'text-primary' : 'text-slate-400'}`}>
            <Home className="h-5 w-5" />
            <span className="text-[9px] font-bold uppercase tracking-widest">Home</span>
          </Link>

          <button className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-primary transition-all">
            <LayoutGrid className="h-5 w-5" />
            <span className="text-[9px] font-bold uppercase tracking-widest">Explore</span>
          </button>

          {/* Sleek Middle Cart Button */}
          <Link href="/retailer/cart" className="relative group flex flex-col items-center">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary p-3.5 rounded-full shadow-lg shadow-primary/30 text-white flex items-center justify-center relative border-4 border-[#fcfcfc] -mt-8"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] h-5 w-5 rounded-full flex items-center justify-center border-2 border-white font-black">
                  {cartCount}
                </span>
              )}
            </motion.div>
            <div className="mt-1 whitespace-nowrap text-center">
               <span className="text-[9px] font-black text-primary uppercase tracking-widest block leading-none">₹{cartTotal.toLocaleString()}</span>
               <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest block mt-0.5">CART</span>
            </div>
          </Link>

          <Link href="/retailer/orders" className={`flex flex-col items-center gap-0.5 transition-all ${pathname === '/retailer/orders' ? 'text-primary' : 'text-slate-400'}`}>
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[9px] font-bold uppercase tracking-widest">Orders</span>
          </Link>

          <button className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-primary transition-all">
            <User className="h-5 w-5" />
            <span className="text-[9px] font-bold uppercase tracking-widest">Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
