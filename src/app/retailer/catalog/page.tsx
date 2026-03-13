"use client"

import { useState } from "react";
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from "@/lib/data-mock";
import { ProductCard } from "@/components/retailer/ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, ChevronLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = selectedCategory 
    ? INITIAL_PRODUCTS.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase())
    : [];

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
  };

  return (
    <div className="space-y-8 max-w-screen-xl mx-auto pb-10">
      <AnimatePresence mode="wait">
        {!selectedCategory ? (
          <motion.div 
            key="category-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Banner Section */}
            <div className="w-full h-36 rounded-3xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center p-8 relative overflow-hidden shadow-2xl shadow-orange-200">
              <div className="z-10">
                <p className="text-white/80 text-xs font-black uppercase tracking-widest">SEASONAL STOCK</p>
                <p className="text-white text-3xl font-black leading-tight">Up to 25% Off Bulk</p>
                <p className="text-white text-xs mt-2 font-bold opacity-90 uppercase">Orders above ₹10,000</p>
              </div>
              <Tag className="absolute -right-6 -bottom-6 h-32 w-32 text-white/10 rotate-12" />
            </div>

            {/* Category Selection */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">Shop by Category</h2>
                <span className="text-orange-500 text-sm font-bold flex items-center gap-1">View All <ArrowRight className="h-4 w-4" /></span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {INITIAL_CATEGORIES.map((cat) => (
                  <motion.button
                    key={cat.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCategoryClick(cat.name)}
                    className="group relative h-40 rounded-[2rem] bg-white border-2 border-slate-50 overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-200 transition-all text-left"
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
                    <Image 
                      src={`https://picsum.photos/seed/${cat.slug}/400/400`}
                      alt={cat.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-4 left-4 z-20">
                      <p className="text-white font-black text-lg leading-tight">{cat.name}</p>
                      <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider">Explore Collection</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Featured Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Daily Deals</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {INITIAL_PRODUCTS.slice(0, 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="product-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedCategory(null)}
                className="p-2 bg-white rounded-full shadow-md border hover:bg-slate-50"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-2xl font-black text-slate-900">{selectedCategory}</h1>
                <p className="text-slate-500 text-sm font-medium">{filteredProducts.length} Items Available</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}