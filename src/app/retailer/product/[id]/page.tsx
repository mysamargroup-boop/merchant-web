"use client"

import { use, useState, useMemo } from "react";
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
  Info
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
  
  const product = INITIAL_PRODUCTS.find(p => p.id === id);
  const [quantity, setQuantity] = useState(product?.moq || 1);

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
          <button className="p-3 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-all">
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
        <div className="lg:col-span-7 space-y-6">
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
                <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-3">
                  <spec.icon className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">{spec.label}</p>
                    <p className="text-sm font-bold text-slate-900 leading-tight">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Pricing & Actions */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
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
                    {product.wholesalePrice.toLocaleString()}
                  </span>
                  <span className="text-xl text-slate-300 font-bold line-through diagonal-strike">₹{product.mrp}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full uppercase tracking-tighter border border-emerald-200">
                  {Math.round(((product.mrp - product.wholesalePrice) / product.mrp) * 100)}% Margin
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
                  <div key={idx} className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-center ${idx === 0 ? 'border-orange-500 bg-orange-50/30' : 'border-slate-100 bg-slate-50/50'}`}>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{tier.range}</span>
                    <span className="text-xl font-black text-slate-900 tracking-tight">₹{tier.price}</span>
                  </div>
                ))}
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
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
