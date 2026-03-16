"use client"

import { use, useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { INITIAL_PRODUCTS } from "@/lib/data-mock";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/retailer/ProductCard";
import { 
  ChevronLeft, 
  Share2, 
  Heart, 
  ShoppingCart, 
  IndianRupee, 
  Package, 
  Truck,
  Minus,
  Plus,
  Sparkles,
  Info,
  ShieldCheck,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const isInWishlist = useStore((state) => state.isInWishlist(id));

  // Recently Visited logic
  useEffect(() => {
    if (id) {
      const recentlyVisited = JSON.parse(localStorage.getItem('recentlyVisited') || '[]');
      const updatedList = [id, ...recentlyVisited.filter((productId: string) => productId !== id)].slice(0, 10);
      localStorage.setItem('recentlyVisited', JSON.stringify(updatedList));
    }
  }, [id]);
  
  const product = INITIAL_PRODUCTS.find(p => p.id === id);
  const [quantity, setQuantity] = useState(product?.moq || 1);

  const currentPrice = useMemo(() => {
    if (!product || !product.pricingTiers || product.pricingTiers.length === 0) {
      return product?.wholesalePrice || 0;
    }
    let activePrice = product.wholesalePrice;
    for (const tier of product.pricingTiers) {
      const match = tier.range.match(/\d+/);
      if (match) {
        const minQty = parseInt(match[0], 10);
        if (quantity >= minQty) {
          activePrice = tier.price;
        }
      }
    }
    return activePrice;
  }, [quantity, product]);

  const currentMargin = useMemo(() => {
    if (!product || !product.mrp) return 0;
    return Math.round(((product.mrp - currentPrice) / product.mrp) * 100);
  }, [currentPrice, product]);

  const recommendedProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter(p => p.id !== id).slice(0, 4);
  }, [id]);

  const images = useMemo(() => [
    product?.imageUrl || "",
    "https://picsum.photos/seed/p2/800/800",
    "https://picsum.photos/seed/p3/800/800",
  ], [product]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <p className="text-slate-500 font-bold">Product not found</p>
        <Button onClick={() => router.back()}>Go Back</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to Cart",
      description: `${quantity} units of ${product.name} added.`,
    });
  };

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => Math.max(product.moq, prev - 1));

  return (
    <div className="max-w-[1440px] mx-auto px-2 sm:px-4 py-6 pb-32">
      {/* Header with Small Back Button */}
      <nav className="mb-8 flex items-center justify-between">
        <button 
          onClick={() => router.back()} 
          className="flex items-center gap-2 text-slate-600 hover:text-primary transition-all active:scale-95 group"
        >
          <div className="size-8 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
            <ChevronLeft className="h-4 w-4" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Return to Catalog</span>
        </button>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              const url = window.location.href;
              const text = `Check out ${product.name} on WholesaleMart!`;
              window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n' + url)}`, '_blank');
              toast({ title: "Opening WhatsApp..." });
            }}
            className="p-3 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-all group hover:border-emerald-200"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-slate-400 group-hover:text-emerald-500" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </button>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              toast({ title: "Link copied to clipboard" });
            }}
            className="p-3 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-all"
          >
            <Share2 className="h-5 w-5 text-slate-600" />
          </button>
          <button 
            onClick={() => toggleWishlist(product)}
            className={`p-3 border rounded-2xl transition-all active:scale-90 ${isInWishlist ? 'text-red-500 bg-red-50 border-red-100' : 'text-slate-600 bg-white border-slate-100 hover:shadow-md'}`}
          >
            <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/30 overflow-hidden relative group">
            <Carousel className="w-full">
              <CarouselContent>
                {images.map((img, index) => (
                  <CarouselItem key={index}>
                    <div className="relative aspect-square w-full flex items-center justify-center bg-slate-50/20">
                      <Image 
                        src={img} 
                        alt={product.name}
                        fill
                        className="object-contain p-12 lg:p-20"
                        priority
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-6 size-12 bg-white/90 border-none shadow-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <CarouselNext className="right-6 size-12 bg-white/90 border-none shadow-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </Carousel>
            
            <div className="absolute top-6 left-6 flex gap-2">
              <Badge className="bg-orange-500 text-white border-none text-[10px] font-black uppercase tracking-widest px-3 py-1 shadow-lg shadow-orange-200">Wholesale Exclusive</Badge>
              {product.margin && (
                <Badge className="bg-emerald-500 text-white border-none text-[10px] font-black uppercase tracking-widest px-3 py-1 shadow-lg shadow-emerald-200">{product.margin}</Badge>
              )}
            </div>
          </div>

          {/* Desktop Description & Specs */}
          <div className="hidden lg:block space-y-8 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <Info className="h-5 w-5 text-orange-500" /> Item Specifications
              </h3>
              <p className="text-slate-500 font-medium leading-relaxed text-lg">
                {product.description}
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: 'Wholesale Pack', value: product.packSize, icon: Package },
                { label: 'Shelf Life', value: product.shelfLife, icon: ClockIcon },
                { label: 'Storage Cond.', value: product.storage, icon: ShieldCheck }
              ].map((spec, i) => (
                <div key={i} className="bg-slate-50 p-4 sm:p-5 rounded-3xl border border-slate-100 space-y-2">
                  <spec.icon className="h-4 w-4 text-orange-500" />
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{spec.label}</p>
                    <p className="text-xs font-bold text-slate-900 leading-tight">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Pricing & Actions */}
        <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white p-8 lg:p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 space-y-8">
            <div className="space-y-2">
              <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.3em]">{product.brand}</span>
              <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight tracking-tight">{product.name}</h1>
            </div>

            <div className="flex items-center justify-between items-baseline">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Wholesale Window</p>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-black text-orange-600 tracking-tighter flex items-center">
                    <IndianRupee className="h-7 w-7 mr-1" />
                    {currentPrice.toLocaleString()}
                  </span>
                  <span className="text-xl text-slate-300 font-bold line-through diagonal-strike">₹{product.mrp}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full uppercase tracking-tighter border border-emerald-200">
                  {currentMargin}% Margin
                </span>
              </div>
            </div>

            {/* Bulk Pricing Tiers */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <Zap className="h-3 w-3 text-orange-500 fill-current" /> Bulk Advantage Pricing
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.pricingTiers?.map((tier, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => {
                      const match = tier.range.match(/\d+/);
                      const minQtyForTier = match ? parseInt(match[0], 10) : product.moq;
                      setQuantity(Math.max(product.moq, minQtyForTier));
                    }}
                    className={`p-4 text-left rounded-2xl border-2 transition-all flex flex-col justify-center active:scale-95 hover:border-orange-500 ${currentPrice === tier.price ? 'border-orange-500 bg-orange-50/30' : 'border-slate-100 bg-slate-50/50 hover:bg-slate-50'}`}
                  >
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{tier.range}</span>
                    <span className="text-xl font-black text-slate-900 tracking-tight">₹{tier.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 💰 Profit Margin Calculator */}
            <div className="space-y-4 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-500/5 dark:to-teal-500/5 p-6 rounded-3xl border border-emerald-100 dark:border-emerald-500/20">
              <h3 className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <IndianRupee className="h-3 w-3" /> Profit Margin Calculator
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 text-center">
                    <p className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Buy Price</p>
                    <p className="text-lg font-black text-orange-600">₹{currentPrice}</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 text-center">
                    <p className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Sell at MRP</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white">₹{product.mrp}</p>
                  </div>
                  <div className="bg-emerald-500 p-4 rounded-2xl text-center text-white shadow-lg shadow-emerald-200 dark:shadow-none">
                    <p className="text-[8px] font-black uppercase tracking-widest mb-1 text-emerald-100">Profit/Unit</p>
                    <p className="text-lg font-black">₹{(product.mrp - currentPrice).toLocaleString()}</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-500/20 flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Total Profit on {quantity} units</p>
                    <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">₹{((product.mrp - currentPrice) * quantity).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Margin</p>
                    <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{currentMargin}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Merchant Commitment & Inventory */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Inventory Status</p>
                <p className="text-lg font-black text-slate-900">{product.stock}+ Units</p>
              </div>
              <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Min. Commitment</p>
                <p className="text-lg font-black text-slate-900">{product.moq} Units</p>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-slate-100 rounded-3xl p-1.5 border border-slate-200">
                  <button onClick={decrement} className="size-12 rounded-2xl bg-white text-orange-600 shadow-sm flex items-center justify-center active:scale-90 transition-transform disabled:opacity-50">
                    <Minus className="h-5 w-5 font-bold" />
                  </button>
                  <div className="w-16 text-center font-black text-2xl">{quantity}</div>
                  <button onClick={increment} className="size-12 rounded-2xl bg-white text-orange-600 shadow-sm flex items-center justify-center active:scale-90 transition-transform">
                    <Plus className="h-5 w-5 font-bold" />
                  </button>
                </div>
                <Button 
                  onClick={handleAddToCart}
                  className="flex-1 h-16 rounded-[1.5rem] bg-gradient-to-r from-orange-500 to-red-600 text-white font-black text-lg shadow-2xl shadow-orange-200 border-none transition-all active:scale-[0.98] gap-3"
                >
                  <ShoppingCart className="h-6 w-6" /> Add to Shop Cart
                </Button>
              </div>
              
              <div className="bg-emerald-50 p-5 rounded-[2rem] border border-emerald-100 flex items-center gap-4">
                <div className="size-10 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">Priority Logistics</p>
                  <p className="text-xs font-bold text-emerald-900">Arrives Tomorrow Morning • Free Bulk Shipping</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Section - Mobile specs fallback */}
      <div className="lg:hidden mt-12 space-y-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-6">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Product Details</h3>
          <p className="text-slate-500 font-medium leading-relaxed">{product.description}</p>
          <div className="space-y-4">
            {[
              { label: 'Pack Size', value: product.packSize },
              { label: 'Shelf Life', value: product.shelfLife },
              { label: 'Storage', value: product.storage }
            ].map((spec, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{spec.label}</span>
                <span className="font-bold text-slate-900">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      <div className="mt-24 space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-2xl bg-orange-50 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-orange-500" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Recommended for Your Store</h2>
          </div>
          <button className="text-[10px] font-black text-orange-600 uppercase tracking-widest hover:underline">View All Suggestions</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {recommendedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Minimal Icons for specifications
function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  )
}
