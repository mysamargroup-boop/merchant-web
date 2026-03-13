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
    <div className="max-w-screen-xl mx-auto pb-10">
      <AnimatePresence mode="wait">
        {!selectedCategory ? (
          <motion.div 
            key="category-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Banner Section */}
            <div className="px-4">
              <div className="w-full h-32 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center p-6 relative overflow-hidden shadow-xl shadow-orange-100">
                <div className="z-10">
                  <p className="text-white/80 text-[10px] font-black uppercase tracking-widest">AMUL EXCLUSIVE</p>
                  <p className="text-white text-2xl font-black leading-tight">Fresh Stock Arrived</p>
                  <p className="text-white text-[10px] mt-1 font-bold opacity-90 uppercase">Up to 22% Bulk Margin</p>
                </div>
                <Tag className="absolute -right-4 -bottom-4 h-24 w-24 text-white/10 rotate-12" />
              </div>
            </div>

            {/* Category Selection - Landscape View */}
            <div className="px-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-slate-900 tracking-tight">Shop by Category</h2>
              </div>
              
              <div className="flex flex-col gap-3">
                {INITIAL_CATEGORIES.map((cat) => (
                  <motion.button
                    key={cat.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCategoryClick(cat.name)}
                    className="group relative h-20 rounded-xl bg-white border border-slate-100 overflow-hidden shadow-sm flex items-center p-4 gap-4"
                  >
                    <div className="h-12 w-12 rounded-lg bg-orange-50 flex items-center justify-center text-2xl">
                      {cat.emoji || '📦'}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-900 font-black text-base leading-tight">{cat.name}</p>
                      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Tap to View Products</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-orange-500 opacity-30 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Featured Section - Edge to Edge Grid */}
            <div className="space-y-4">
              <div className="px-4 flex items-center justify-between">
                <h2 className="text-lg font-black text-slate-900 tracking-tight">Daily Deals</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-slate-100 border-y border-slate-100">
                {INITIAL_PRODUCTS.map((product) => (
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
            className="space-y-4"
          >
            <div className="px-4 flex items-center gap-4">
              <button 
                onClick={() => setSelectedCategory(null)}
                className="p-2 bg-white rounded-full shadow-md border hover:bg-slate-50"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-xl font-black text-slate-900">{selectedCategory}</h1>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{filteredProducts.length} Items Available</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-slate-100 border-y border-slate-100">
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
