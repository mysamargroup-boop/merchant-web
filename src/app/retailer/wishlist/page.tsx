"use client"

import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/retailer/ProductCard";
import { Heart, ShoppingBag, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function WishlistPage() {
  const router = useRouter();
  const wishlist = useStore((state) => state.wishlist);

  if (wishlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-6 px-6 text-center">
        <div className="bg-orange-50 p-10 rounded-[3rem] shadow-inner">
          <Heart className="h-16 w-16 text-orange-200" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Your Wishlist is Empty</h2>
          <p className="text-slate-500 font-medium max-w-[280px] mx-auto">Save your favorite wholesale products here for easy ordering later.</p>
        </div>
        <Link href="/retailer/catalog">
          <Button className="rounded-2xl h-14 px-10 font-bold text-lg bg-gradient-to-r from-orange-500 to-red-600 border-none shadow-xl shadow-primary/20 text-white">Explore Catalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 pb-24">
      {/* Centered Header with Small Back Button */}
      <div className="px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-slate-50">
        <div className="relative flex items-center justify-between h-10">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-1 text-slate-600 hover:text-primary transition-all active:scale-95 z-10"
          >
            <ChevronLeft className="h-3 w-3" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
          </button>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">My Wishlist</h1>
          </div>
          <div className="w-12 z-10" />
        </div>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] text-center mt-1">{wishlist.length} Items Saved</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-px bg-slate-100 border-y border-slate-100">
        <AnimatePresence mode="popLayout">
          {wishlist.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
