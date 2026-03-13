"use client"

import Link from "next/link";
import { Search, Store, Bell, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INITIAL_CATEGORIES } from "@/lib/data-mock";
import { usePathname } from "next/navigation";

export function RetailerNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center px-4 py-3 justify-between gap-3 max-w-screen-xl mx-auto">
        <Link href="/retailer/catalog" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg text-white shadow-sm">
            <Store className="h-5 w-5" />
          </div>
          <h1 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">Wholesale Mart</h1>
        </Link>
        <div className="relative">
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white border-2 border-white">3</span>
          </Button>
        </div>
      </div>

      <div className="px-4 pb-3 max-w-screen-xl mx-auto">
        <div className="relative">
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

      {/* Horizontal Category Scroll - Matches Stitch Folder */}
      <div className="flex gap-3 px-4 pb-4 overflow-x-auto no-scrollbar max-w-screen-xl mx-auto">
        <div className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-5 shadow-md shadow-primary/20">
          <p className="text-sm font-black">All Items</p>
        </div>
        {INITIAL_CATEGORIES.map((cat) => (
          <div key={cat.id} className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 shadow-sm">
            <span className="text-primary font-bold text-sm">
              {cat.slug === 'ice-cream' ? '🍦' : cat.slug === 'namkeen' ? '🥨' : cat.slug === 'dairy' ? '🥛' : '📦'}
            </span>
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{cat.name}</p>
          </div>
        ))}
      </div>
    </header>
  );
}