"use client"

import { useState, useEffect } from "react";
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from "@/lib/data-mock";
import { ProductCard } from "@/components/retailer/ProductCard";
import { ProductSkeleton } from "@/components/retailer/ProductSkeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, ChevronLeft, ArrowRight, Sparkles, SearchX, Zap, Clock, TrendingUp } from "lucide-react";
import { useStore } from "@/lib/store";
import Image from "next/image";

export default function CatalogPage() {
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const searchQuery = useStore((state) => state.searchQuery);
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    // Simulate initial data loading
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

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

  const [recentlyVisited, setRecentlyVisited] = useState<any[]>([]);

  useEffect(() => {
    const storedIds = JSON.parse(localStorage.getItem('recentlyVisited') || '[]');
    if (storedIds.length > 0) {
      const visitedProducts = storedIds
        .map((id: string) => INITIAL_PRODUCTS.find(p => p.id === id))
        .filter(Boolean);
      setRecentlyVisited(visitedProducts);
    }
  }, []);

  const hotDeals = INITIAL_PRODUCTS.filter(p => {
    if (!p.margin) return false;
    const marginValue = parseInt(p.margin.match(/\d+/)?.[0] || '0');
    return marginValue >= 10; // Products with 10% or more margin are "Hot Deals"
  });

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="max-w-[1440px] mx-auto px-2 sm:px-4 space-y-10">
        <Skeleton className="w-full h-64 rounded-[2.5rem]" />
        <div className="space-y-6">
          <Skeleton className="h-8 w-48" />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto overflow-hidden">
      <AnimatePresence mode="wait">
        {!selectedCategory && !searchQuery ? (
          <motion.div 
            key="category-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-10"
          >
            {/* Hero Section */}
            <div className="px-0">
              <div className="w-full min-h-[12rem] sm:min-h-[16rem] lg:min-h-[22rem] rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 flex items-center p-8 sm:p-12 lg:p-20 relative overflow-hidden shadow-2xl shadow-orange-100/50">
                <div className="z-10 space-y-4 sm:space-y-6 max-w-2xl">
                  <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
                    <Sparkles className="h-3 w-3 text-white" />
                    <p className="text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">MERCHANT SPECIAL</p>
                  </div>
                  <h2 className="text-white text-3xl sm:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                    Restock Faster,<br/>Earn Better
                  </h2>
                  <p className="text-white/90 text-[10px] sm:text-base font-bold uppercase tracking-[0.3em]">DIRECT-FROM-PLANT LOGISTICS</p>
                </div>
                <Tag className="absolute -right-12 -bottom-12 h-48 w-48 sm:h-72 sm:w-72 lg:h-[30rem] lg:w-[30rem] text-white/10 rotate-12" />
              </div>
            </div>

            {/* QUICK REORDER */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Quick Restock</h2>
                </div>
                <button className="text-[10px] font-black text-orange-600 uppercase tracking-widest hover:underline">Full History</button>
              </div>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
                {INITIAL_PRODUCTS.slice(0, 3).map((product) => (
                  <div key={product.id} className="min-w-[280px] bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-orange-200 transition-all group">
                    <div className="size-16 relative bg-slate-50 rounded-2xl border border-slate-100 p-2 overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                      <Image src={product.imageUrl} alt={product.name} fill className="object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-black text-slate-900 line-clamp-1 leading-tight">{product.name}</p>
                      <p className="text-[10px] font-bold text-slate-400 mt-1">₹{product.wholesalePrice} / unit</p>
                      <button 
                        onClick={() => {
                          addToCart(product, product.moq);
                        }}
                        className="mt-2 text-[9px] font-black text-orange-600 uppercase tracking-widest flex items-center gap-1 hover:text-orange-700"
                      >
                        <Zap className="h-2.5 w-2.5 fill-current" /> Fast Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CATEGORIES */}
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Essential Categories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {INITIAL_CATEGORIES.map((cat, idx) => (
                  <motion.button
                    key={cat.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCategoryClick(cat.name)}
                    className="group relative h-20 bg-white rounded-2xl border border-slate-100 flex items-center px-5 gap-4 active:bg-slate-50 transition-all hover:shadow-lg hover:shadow-orange-500/5 hover:border-orange-100"
                  >
                    <div className="h-12 w-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform">
                      {cat.emoji || '📦'}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-slate-900 font-black text-base leading-tight mb-0.5">{cat.name}</p>
                      <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">Browse full inventory</p>
                    </div>
                    <div className="h-7 w-7 rounded-full border border-slate-100 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">
                      <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-white" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* MAIN GRID - HOT DEALS */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-500" />
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Today's Hot Deals</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                {hotDeals.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>

            {/* RECENTLY VISITED */}
            {recentlyVisited.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-indigo-500" />
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Recently Visited</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                  {recentlyVisited.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="product-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="py-4 flex items-center gap-4 bg-white/80 backdrop-blur-md border-b sticky top-0 z-20">
              <button 
                onClick={() => { setSelectedCategory(null); useStore.getState().setSearchQuery(''); }}
                className="p-2 bg-white rounded-full shadow-lg border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all"
              >
                <ChevronLeft className="h-5 w-5 text-slate-900" />
              </button>
              <div>
                <h1 className="text-xl font-black text-slate-900 tracking-tight">
                  {searchQuery ? `Search: "${searchQuery}"` : selectedCategory}
                </h1>
                <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest">
                  {filteredProducts.length} Premium items found
                </p>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 pb-12">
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
