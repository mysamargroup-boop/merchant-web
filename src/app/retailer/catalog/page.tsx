
"use client"

import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from "@/lib/data-mock";
import { ProductCard } from "@/components/retailer/ProductCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Tag } from "lucide-react";

export default function CatalogPage() {
  return (
    <div className="space-y-6 pb-24 max-w-screen-xl mx-auto">
      {/* Banner Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="px-0"
      >
        <div className="w-full h-24 rounded-2xl bg-gradient-to-r from-primary to-orange-600 flex items-center p-4 relative overflow-hidden shadow-lg shadow-primary/20">
          <div className="z-10">
            <p className="text-white text-[10px] font-black opacity-80 uppercase tracking-widest">BULK OFFERS</p>
            <p className="text-white text-xl font-black">Flat 15% Off on Dairy</p>
            <p className="text-white text-[10px] mt-1 font-medium">Use Code: <span className="font-bold">DAIRY15</span> | Min Order ₹5000</p>
          </div>
          <Tag className="absolute -right-4 -bottom-4 h-24 w-24 text-white/10 rotate-12" />
        </div>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-transparent h-auto p-0 flex gap-2 justify-start overflow-visible">
            <TabsTrigger 
              value="all" 
              className="h-9 px-5 rounded-full bg-white dark:bg-slate-800 border shadow-sm data-[state=active]:bg-primary data-[state=active]:text-white font-bold text-sm transition-all"
            >
              All Items
            </TabsTrigger>
            {INITIAL_CATEGORIES.map(cat => (
              <TabsTrigger 
                key={cat.id} 
                value={cat.slug} 
                className="h-9 px-5 rounded-full bg-white dark:bg-slate-800 border shadow-sm data-[state=active]:bg-primary data-[state=active]:text-white font-bold text-sm transition-all"
              >
                {cat.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-slate-900 dark:text-white">Our Catalog</h2>
        <Badge variant="outline" className="text-[10px] font-bold text-primary border-primary/20">₹ Best Wholesale Prices</Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {INITIAL_PRODUCTS.map((product, idx) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
