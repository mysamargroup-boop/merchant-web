
"use client"

import { RetailerNavbar } from "@/components/retailer/RetailerNavbar";
import { useStore } from "@/lib/store";
import { Home, ShoppingBag, User, ShoppingCart, Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter, ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function RetailerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const cart = useStore((state) => state.cart);
  const cartTotal = cart.reduce((acc, item) => acc + (item.wholesalePrice * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const setProfileOpen = useStore((state) => state.setProfileOpen);
  const setCartOpen = useStore((state) => state.setCartOpen);
  
  const [isNavExpanded, setIsNavExpanded] = useState(false);

  const navItems = [
    { label: 'Home', icon: Home, href: '/retailer/catalog' },
    { label: 'Orders', icon: ShoppingBag, href: '/retailer/orders' },
    { label: 'Wishlist', icon: Heart, href: '/retailer/wishlist' },
    { label: 'Profile', icon: User, href: 'profile' },
  ];

  const quickLinks = [
    { label: 'Catalog', href: '/retailer/catalog' },
    { label: 'My Orders', href: '/retailer/orders' },
    { label: 'Wishlist', href: '/retailer/wishlist' },
    { label: 'Bulk Discounts', href: '/retailer/catalog' },
  ];

  const supportLinks = [
    { label: 'Privacy Policy', href: '/retailer/privacy' },
    { label: 'Terms of Service', href: '/retailer/terms' },
    { label: 'Shipping Info', href: '/retailer/shipping' },
    { label: 'Returns', href: '/retailer/returns' },
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.href === 'profile') {
      setProfileOpen(true);
    } else {
      router.push(item.href);
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950 flex flex-col font-body selection:bg-primary/10 overflow-x-hidden transition-colors duration-300">
      <RetailerNavbar />
      
      <main className="flex-1 max-w-[1440px] mx-auto w-full px-2 sm:px-4 py-6 pb-24 xl:pb-12">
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

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pt-16 pb-32 lg:pb-16 px-4">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12 text-center md:text-left">
          <div className="space-y-6">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-xl text-white shadow-lg shadow-orange-200">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Wholesale<span className="text-orange-500">Mart</span></h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              India's leading B2B wholesale platform connecting premium brands with local retailers. Bulk prices, guaranteed freshness.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <button key={i} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-orange-500 hover:bg-orange-50 transition-all">
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">Quick Links</h3>
            <nav className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <Link key={link.label} href={link.href} className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-orange-500 transition-colors text-center md:text-left">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">Support</h3>
            <nav className="flex flex-col gap-4">
              {supportLinks.map((link) => (
                <Link key={link.label} href={link.href} className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-orange-500 transition-colors text-center md:text-left">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-3 text-sm font-bold text-slate-600 dark:text-slate-400">
                <Phone className="h-4 w-4 text-orange-500" /> +91 98765 43210
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3 text-sm font-bold text-slate-600 dark:text-slate-400">
                <Mail className="h-4 w-4 text-orange-500" /> support@bharattrade.in
              </div>
              <div className="flex items-start justify-center md:justify-start gap-3 text-sm font-bold text-slate-600 dark:text-slate-400 leading-tight">
                <MapPin className="h-4 w-4 text-orange-500 shrink-0" /> Sagar, Madhya Pradesh, India
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1440px] mx-auto border-t border-slate-50 dark:border-slate-800 mt-16 pt-8 text-center lg:text-left flex flex-col lg:flex-row justify-between gap-4">
          <p className="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest">© 2024 BharatTrade Wholesale Logistics Pvt. Ltd.</p>
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-end gap-6">
             <button onClick={() => window.open('https://instagram.com/shubham__nema', '_blank')} className="text-[10px] font-black uppercase tracking-widest group">
               <span className="text-slate-400">Designed by </span>
               <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">Samar</span>
             </button>
             <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Secure B2B Network</span>
          </div>
        </div>
      </footer>
      
      <div className={`fixed z-50 xl:hidden transition-all duration-500
        bottom-4 left-1/2 -translate-x-1/2 w-[94%] 
        md:bottom-auto md:top-1/2 md:right-6 md:left-auto md:translate-x-0 md:-translate-y-1/2 ${isNavExpanded ? 'md:w-16' : 'md:w-16'}
      `}>
        <motion.nav 
          layout
          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-3xl border border-white/60 dark:border-slate-800 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] 
            px-6 py-2.5 flex justify-between items-center relative
            md:flex-col md:py-8 md:px-0 md:gap-8
          "
        >
          {navItems.map((item, idx) => {
            const isActive = pathname === item.href;
            return (
              <button 
                key={idx}
                onClick={() => handleNavClick(item)}
                className={`flex flex-col items-center gap-1 transition-all flex-1 ${isActive ? 'text-orange-500' : 'text-slate-400 hover:text-orange-400'} ${!isNavExpanded && 'md:hidden'}`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-[8px] font-black uppercase tracking-widest text-center md:hidden">{item.label}</span>
              </button>
            )
          })}

          <div className="relative group flex flex-col items-center px-2 -mt-12 md:-mt-0 md:px-0 order-first md:order-none">
            <motion.button
              layout
              onClick={() => setCartOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-full shadow-2xl shadow-orange-300 dark:shadow-orange-900/20 text-white flex items-center justify-center relative border-[4px] border-white dark:border-slate-900 z-20"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900 font-black">
                  {cartCount}
                </span>
              )}
            </motion.button>
            <button 
              onClick={() => setCartOpen(true)}
              className="mt-1.5 text-center bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/50 dark:border-slate-700 shadow-sm md:hidden"
            >
               <span className="text-[8px] font-black text-orange-600 dark:text-orange-400 uppercase tracking-widest block leading-none whitespace-nowrap">₹{cartTotal.toLocaleString()}</span>
            </button>
          </div>
          
          <button 
            onClick={() => setIsNavExpanded(!isNavExpanded)}
            className="hidden md:flex absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/80 dark:bg-slate-800 border border-white/60 dark:border-slate-700 p-1 rounded-full shadow-lg text-slate-400 hover:text-orange-500 transition-all"
          >
            {isNavExpanded ? <ChevronLeft className="h-3 w-3 rotate-90" /> : <ChevronRight className="h-3 w-3 rotate-90" />}
          </button>
        </motion.nav>
      </div>
    </div>
  );
}
