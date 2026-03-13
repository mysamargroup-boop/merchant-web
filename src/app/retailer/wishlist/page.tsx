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
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Your Wishlist is Empty</h2>
          <p className="text-slate-500 font-medium max-w-[280px] mx-auto">Save your favorite wholesale products here for easy ordering later.</p>
        </div>
        <Link href="/retailer/catalog">
          <Button className="rounded-2xl h-14 px-10 font-black text-lg bg-primary shadow-xl shadow-primary/20">Explore Catalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 pb-24">
      <div className="px-6 py-4 flex items-center gap-4 bg-white/80 backdrop-blur-md sticky top-0 z-20">
        <button 
          onClick={() => router.back()}
          className="p-3 bg-white rounded-2xl shadow-lg border border-slate-100 active:scale-95 transition-all"
        >
          <ChevronLeft className="h-6 w-6 text-slate-900" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Wishlist</h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{wishlist.length} Items Saved</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 border-y border-slate-100">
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
