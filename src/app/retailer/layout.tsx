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
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-display">
      <RetailerNavbar />
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-6 py-8 pb-32">
        {children}
      </main>
      
      {/* Modern Floating Bottom Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50">
        <nav className="bg-white/70 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] px-8 py-3 flex justify-between items-center relative overflow-visible">
          
          <Link href="/retailer/catalog" className={`flex flex-col items-center gap-1 transition-all ${pathname === '/retailer/catalog' ? 'text-orange-500' : 'text-slate-400'}`}>
            <Home className="h-6 w-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
          </Link>

          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-orange-500 transition-all">
            <LayoutGrid className="h-6 w-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Explore</span>
          </button>

          {/* Large Floating Cart Button */}
          <Link href="/retailer/cart" className="relative group -top-8">
            <motion.div 
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-orange-500 p-6 rounded-[2rem] shadow-[0_15px_35px_rgba(236,91,19,0.4)] text-white flex items-center justify-center relative border-4 border-[#fcfcfc]"
            >
              <ShoppingCart className="h-7 w-7" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] h-6 w-6 rounded-full flex items-center justify-center border-4 border-[#fcfcfc] font-black">
                  {cartCount}
                </span>
              )}
            </motion.div>
            <div className="absolute top-20 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
               <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest block">₹{cartTotal.toLocaleString()}</span>
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block">CART TOTAL</span>
            </div>
          </Link>

          <Link href="/retailer/orders" className={`flex flex-col items-center gap-1 transition-all ${pathname === '/retailer/orders' ? 'text-orange-500' : 'text-slate-400'}`}>
            <ShoppingBag className="h-6 w-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Orders</span>
          </Link>

          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-orange-500 transition-all">
            <User className="h-6 w-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Account</span>
          </button>
        </nav>
      </div>
    </div>
  );
}