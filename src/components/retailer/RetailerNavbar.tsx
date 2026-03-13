
"use client"

import Link from "next/link";
import { ShoppingCart, User, Search, Store, Bell, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";

export function RetailerNavbar() {
  const cart = useStore((state) => state.cart);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center px-4 py-3 justify-between gap-3 max-w-screen-xl mx-auto">
        <Link href="/retailer/catalog" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg text-white">
            <Store className="h-5 w-5" />
          </div>
          <h1 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">Wholesale Mart</h1>
        </Link>
        <div className="relative">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white border-2 border-white">3</span>
          </Button>
        </div>
      </div>

      <div className="px-4 pb-3 max-w-screen-xl mx-auto">
        <div className="relative group">
          <div className="flex w-full items-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus-within:border-primary focus-within:bg-white transition-all h-11 px-3 shadow-sm">
            <Search className="h-5 w-5 text-slate-400 mr-2" />
            <input 
              className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-400" 
              placeholder="Search brands, products or categories..." 
            />
            <Mic className="h-5 w-5 text-slate-400 cursor-pointer" />
          </div>
        </div>
      </div>
    </header>
  );
}
