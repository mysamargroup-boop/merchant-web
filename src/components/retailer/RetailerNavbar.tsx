"use client"

import Link from "next/link";
import { ShoppingCart, User, Search, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function RetailerNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between px-4 max-w-screen-xl mx-auto">
        <Link href="/retailer/catalog" className="flex items-center gap-2">
          <div className="bg-primary w-8 h-8 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="hidden sm:inline-block font-bold text-lg font-headline text-primary">ConnectRetail</span>
        </Link>
        
        <div className="flex-1 max-w-md mx-4 hidden md:flex relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search products, brands..." 
            className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        <nav className="flex items-center gap-2">
          <Link href="/retailer/orders">
            <Button variant="ghost" size="icon" className="relative">
              <User className="h-6 w-6 text-slate-600" />
            </Button>
          </Link>
          <Link href="/retailer/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-6 w-6 text-slate-600" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-accent">3</Badge>
            </Button>
          </Link>
        </nav>
      </div>
      
      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm outline-none"
          />
        </div>
      </div>
    </header>
  );
}