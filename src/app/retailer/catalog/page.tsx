"use client"

import { INITIAL_PRODUCTS } from "@/lib/data-mock";
import { ProductCard } from "@/components/retailer/ProductCard";
import { motion } from "framer-motion";
import { Tag } from "lucide-react";

export default function CatalogPage() {
  return (
    <div className="space-y-6 max-w-screen-xl mx-auto">
      {/* Banner Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="w-full h-28 rounded-2xl bg-gradient-to-r from-[#10b981] to-emerald-600 flex items-center p-6 relative overflow-hidden shadow-lg shadow-primary/20">
          <div className="z-10">
            <p className="text-white/80 text-[10px] font-black uppercase tracking-widest">BULK OFFERS</p>
            <p className="text-white text-2xl font-black leading-tight">Flat 15% Off on Dairy</p>
            <p className="text-white text-[10px] mt-2 font-bold opacity-90 uppercase">Use Code: DAIRY15 | Min Order ₹5000</p>
          </div>
          <Tag className="absolute -right-4 -bottom-4 h-24 w-24 text-white/10 rotate-12" />
        </div>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {INITIAL_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {/* Double some products to show grid as per screenshot */}
        {INITIAL_PRODUCTS.slice(0, 3).map((product) => (
          <ProductCard key={`dup-${product.id}`} product={product} />
        ))}
      </div>
    </div>
  );
}