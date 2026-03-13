"use client"

import { useState } from "react";
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from "@/lib/data-mock";
import { ProductCard } from "@/components/retailer/ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, ChevronLeft, ArrowRight, Sparkles, SearchX } from "lucide-react";
import { useStore } from "@/lib/store";

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const searchQuery = useStore((state) => state.searchQuery);

  const filteredProducts = INITIAL_PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory 
      ? product.category.toLowerCase() === selectedCategory.toLowerCase()
      : true;
    
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    return matchesCategory && matchesSearch;
  });

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
  };

  return (
    <div className="max-w-[1440px] mx-auto overflow-hidden px-2 sm:px-4">
      <AnimatePresence mode="wait">
        {!selectedCategory && !searchQuery ? (
          <motion.div 
            key="category-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-12"
          >
            {/* Elegant Responsive Banner Section */}
            <div className="px-0">
              <div className="w-full min-h-[12rem] sm:min-h-[16rem] lg:min-h-[22rem] rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 flex items-center p-8 sm:p-12 lg:p-20 relative overflow-hidden shadow-2xl shadow-orange-100/50">
                <div className="z-10 space-y-4 sm:space-y-6 max-w-2xl">
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
                    <Sparkles className="h-3 w-3 text-white" />
                    <p className="text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">AMUL EXCLUSIVE</p>
                  </div>
                  <h2 className="text-white text-3xl sm:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                    Bulk Freshness,<br/>Unbeatable Prices
                  </h2>
                  <p className="text-white/90 text-[10px] sm:text-base font-bold uppercase tracking-[0.3em]">UP TO 22% RETAILER MARGIN</p>
                </div>
                <Tag className="absolute -right-12 -bottom-12 h-48 w-48 sm:h-72 sm:w-72 lg:h-[30rem] lg:w-[30rem] text-white/10 rotate-12" />
              </div>
            </div>

            {/* Category Selection */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Explore Categories</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {INITIAL_CATEGORIES.map((cat, idx) => (
                  <motion.button
                    key={cat.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCategoryClick(cat.name)}
                    className="group relative h-24 bg-white rounded-3xl border border-slate-100 flex items-center px-6 gap-6 active:bg-slate-50 transition-all hover:shadow-lg hover:shadow-orange-500/5 hover:border-orange-100"
                  >
                    <div className="h-16 w-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-3xl shadow-sm group-hover:scale-105 transition-transform">
                      {cat.emoji || '📦'}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-900 font-black text-lg leading-tight mb-1">{cat.name}</p>
                      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Browse full inventory</p>
                    </div>
                    <div className="h-8 w-8 rounded-full border border-slate-100 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">
                      <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-white" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Daily Deals */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Today's Hot Deals</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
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
            className="space-y-6"
          >
            <div className="py-6 flex items-center gap-4 bg-white border-b sticky top-0 z-20">
              <button 
                onClick={() => setSelectedCategory(null)}
                className="p-2.5 bg-white rounded-full shadow-lg border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all"
              >
                <ChevronLeft className="h-6 w-6 text-slate-900" />
              </button>
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  {searchQuery ? `Search Results for "${searchQuery}"` : selectedCategory}
                </h1>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'Item' : 'Premium items'} found
                </p>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pb-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
                <div className="bg-slate-50 p-10 rounded-[3rem] text-slate-200">
                  <SearchX className="h-20 w-20" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900">No matches found</h3>
                  <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your search terms or exploring other categories.</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
