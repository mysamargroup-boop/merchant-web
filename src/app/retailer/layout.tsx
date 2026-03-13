
"use client"

import { RetailerNavbar } from "@/components/retailer/RetailerNavbar";
import { useStore } from "@/lib/store";
import { Home, LayoutGrid, ShoppingBag, User, ShoppingCart, Mail, Phone, MapPin, Facebook, Instagram, Twitter, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function RetailerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const cart = useStore((state) => state.cart);
  const cartTotal = cart.reduce((acc, item) => acc + (item.wholesalePrice * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  const [isNavExpanded, setIsNavExpanded] = useState(false);

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-body selection:bg-primary/10 overflow-x-hidden">
      <RetailerNavbar />
      
      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 sm:px-8 py-6 pb-24 lg:pb-12">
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

      {/* Professional B2B Footer */}
      <footer className="bg-white border-t border-slate-100 pt-16 pb-32 lg:pb-16 px-6">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12 text-center md:text-left">
          <div className="space-y-6">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-xl text-white shadow-lg shadow-orange-200">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-black text-slate-900">Wholesale<span className="text-orange-500">Mart</span></h2>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              India's leading B2B wholesale platform connecting premium brands with local retailers. Bulk prices, guaranteed freshness.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <button key={i} className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-orange-500 hover:bg-orange-50 transition-all">
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Quick Links</h3>
            <nav className="flex flex-col gap-4">
              {['Catalog', 'My Orders', 'Wishlist', 'Bulk Discounts'].map((link) => (
                <Link key={link} href="#" className="text-sm font-bold text-slate-600 hover:text-orange-500 transition-colors">{link}</Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Support</h3>
            <nav className="flex flex-col gap-4">
              {['Privacy Policy', 'Terms of Service', 'Shipping Info', 'Returns'].map((link) => (
                <Link key={link} href="#" className="text-sm font-bold text-slate-600 hover:text-orange-500 transition-colors">{link}</Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-3 text-sm font-bold text-slate-600">
                <Phone className="h-4 w-4 text-orange-500" /> +91 98765 43210
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3 text-sm font-bold text-slate-600">
                <Mail className="h-4 w-4 text-orange-500" /> support@bharattrade.in
              </div>
              <div className="flex items-start justify-center md:justify-start gap-3 text-sm font-bold text-slate-600 leading-tight">
                <MapPin className="h-4 w-4 text-orange-500 shrink-0" /> Wholesale Hub, Sector 12, Mumbai Port
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1440px] mx-auto border-t border-slate-50 mt-16 pt-8 text-center lg:text-left flex flex-col lg:flex-row justify-between gap-4">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">© 2024 BharatTrade Wholesale Logistics Pvt. Ltd.</p>
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-end gap-6">
             <Link 
               href="https://instagram.com/shubham__nema" 
               target="_blank"
               className="text-[10px] font-black uppercase tracking-widest group"
             >
               <span className="text-slate-400">Designed by </span>
               <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">Samar</span>
             </Link>
             <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Secure B2B Network</span>
          </div>
        </div>
      </footer>
      
      {/* Floating Nav: Bottom on Mobile, Expandable Side Pill on Tablet */}
      <div className={`fixed z-50 lg:hidden transition-all duration-500
        bottom-4 left-1/2 -translate-x-1/2 w-[94%] 
        md:bottom-auto md:top-1/2 md:right-6 md:left-auto md:translate-x-0 md:-translate-y-1/2 ${isNavExpanded ? 'md:w-16' : 'md:w-16'}
      `}>
        <motion.nav 
          layout
          className="bg-white/80 backdrop-blur-3xl border border-white/60 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] 
            px-6 py-2.5 flex justify-between items-center relative
            md:flex-col md:py-8 md:px-0 md:gap-8
          "
        >
          {/* Menu Icons (Visible always on mobile, hidden on tablet unless expanded) */}
          <Link href="/retailer/catalog" className={`flex flex-col items-center gap-1 transition-all flex-1 ${pathname === '/retailer/catalog' ? 'text-orange-500' : 'text-slate-400 hover:text-orange-400'} ${!isNavExpanded ? 'md:hidden' : 'md:flex'}`}>
            <Home className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest text-center md:hidden">Home</span>
          </Link>

          <Link href="/retailer/catalog" className={`flex flex-col items-center gap-1 text-slate-400 hover:text-orange-400 transition-all flex-1 ${!isNavExpanded ? 'md:hidden' : 'md:flex'}`}>
            <LayoutGrid className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest text-center md:hidden">Menu</span>
          </Link>

          {/* Elevated Circular Cart Button - Centered Pill on Tablet */}
          <div className="relative group flex flex-col items-center px-2 -mt-12 md:-mt-0 md:px-0">
            <motion.button
              layout
              onClick={() => setIsNavExpanded(!isNavExpanded)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-full shadow-2xl shadow-orange-300 text-white flex items-center justify-center relative border-[4px] border-white z-20"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center border-2 border-white font-black">
                  {cartCount}
                </span>
              )}
            </motion.button>
            <div className="mt-1.5 text-center bg-white/90 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/50 shadow-sm md:hidden">
               <span className="text-[8px] font-black text-orange-600 uppercase tracking-widest block leading-none whitespace-nowrap">₹{cartTotal.toLocaleString()}</span>
            </div>
            
            {/* Tablet Prompt Tooltip */}
            <span className={`hidden md:block absolute -left-20 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap ${isNavExpanded ? 'hidden' : ''}`}>
              Expand Nav
            </span>
          </div>

          <Link href="/retailer/orders" className={`flex flex-col items-center gap-1 transition-all flex-1 ${pathname === '/retailer/orders' ? 'text-orange-500' : 'text-slate-400 hover:text-orange-400'} ${!isNavExpanded ? 'md:hidden' : 'md:flex'}`}>
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest text-center md:hidden">Orders</span>
          </Link>

          <button className={`flex flex-col items-center gap-1 text-slate-400 hover:text-orange-400 transition-all flex-1 ${!isNavExpanded ? 'md:hidden' : 'md:flex'}`}>
            <User className="h-5 w-5" />
            <span className="text-[8px] font-black uppercase tracking-widest text-center md:hidden">Profile</span>
          </button>
          
          {/* Tablet Expand/Collapse Trigger Button (Floating Indicator) */}
          <button 
            onClick={() => setIsNavExpanded(!isNavExpanded)}
            className="hidden md:flex absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/80 border border-white/60 p-1 rounded-full shadow-lg text-slate-400 hover:text-orange-500 transition-all"
          >
            {isNavExpanded ? <ChevronLeft className="h-3 w-3 rotate-90" /> : <ChevronRight className="h-3 w-3 rotate-90" />}
          </button>
        </nav>
      </div>
    </div>
  );
}
