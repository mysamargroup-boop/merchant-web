"use client"

import Link from "next/link";
import { Search, Store, Bell, Mic, Heart, ShoppingBag, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

export function RetailerNavbar() {
  const wishlistCount = useStore((state) => state.wishlist.length);
  const cartCount = useStore((state) => state.cart.length);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100">
      <div className="flex items-center px-6 py-4 justify-between gap-4 max-w-screen-xl mx-auto">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-100 rounded-2xl lg:hidden">
            <Menu className="h-6 w-6 text-slate-600" />
          </button>
          <Link href="/retailer/catalog" className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-2xl text-white shadow-lg shadow-orange-200">
              <Store className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 hidden sm:block">Wholesale<span className="text-orange-500">Mart</span></h1>
          </Link>
        </div>

        <div className="flex-1 max-w-lg hidden md:block">
          <div className="relative">
            <div className="flex w-full items-center rounded-2xl bg-slate-100 border border-transparent focus-within:border-orange-500 focus-within:bg-white transition-all h-12 px-4 shadow-inner">
              <Search className="h-5 w-5 text-slate-400 mr-2" />
              <input 
                className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-400 font-medium" 
                placeholder="Search brands, products..." 
              />
              <Mic className="h-5 w-5 text-slate-400 cursor-pointer hover:text-orange-500 transition-colors" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/retailer/wishlist">
            <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-50 hover:text-orange-500 transition-all">
              <Heart className={`h-6 w-6 ${wishlistCount > 0 ? 'fill-primary text-primary' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white">
                  {wishlistCount}
                </span>
              )}
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-50 hover:text-orange-500 transition-all">
            <Bell className="h-6 w-6" />
            <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white">3</span>
          </Button>
          <Link href="/retailer/cart">
            <Button variant="ghost" size="icon" className="rounded-2xl relative hover:bg-orange-50 hover:text-orange-500 transition-all">
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="px-6 pb-4 md:hidden">
        <div className="relative">
          <div className="flex w-full items-center rounded-2xl bg-slate-100 h-11 px-4 shadow-inner border border-transparent focus-within:border-orange-500 focus-within:bg-white transition-all">
            <Search className="h-5 w-5 text-slate-400 mr-2" />
            <input 
              className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-400" 
              placeholder="Search products..." 
            />
            <Mic className="h-5 w-5 text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
