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
  Sparkles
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
    <div className="max-w-screen-md mx-auto bg-[#f8f6f6] min-h-screen pb-32">
      {/* Header with Centered Title */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b px-4 py-3">
        <div className="relative flex items-center justify-between">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-1 text-slate-600 hover:text-primary transition-all active:scale-95 z-10"
          >
            <ChevronLeft className="h-3 w-3" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
          </button>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Product Details</h2>
          </div>

          <div className="flex items-center gap-1 z-10">
            <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <Share2 className="h-4 w-4 text-slate-600" />
            </button>
            <button 
              onClick={() => toggleWishlist(product)}
              className={`p-2 rounded-xl transition-all active:scale-90 ${isInWishlist ? 'text-red-500 bg-red-50' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Image Section - Carousel */}
      <div className="bg-white px-8 py-4 mb-2 relative group">
        <Carousel className="w-full">
          <CarouselContent>
            {images.map((img, index) => (
              <CarouselItem key={index}>
                <div className="relative aspect-square w-full flex items-center justify-center bg-slate-50/30 rounded-3xl overflow-hidden border border-slate-100">
                  <Image 
                    src={img} 
                    alt={product.name}
                    fill
                    className="object-contain p-8"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 border-none shadow-lg" />
          <CarouselNext className="right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 border-none shadow-lg" />
        </Carousel>
      </div>

      {/* Product Header Info */}
      <div className="px-6 py-8 bg-white mb-2 space-y-4 rounded-b-[2.5rem] shadow-sm">
        <div className="flex items-center gap-2">
          <Badge className="bg-orange-100 text-orange-600 border-none text-[10px] font-bold uppercase rounded-lg px-2 tracking-widest">Wholesale Only</Badge>
          <span className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em]">{product.brand}</span>
        </div>
        <h1 className="text-2xl font-bold leading-tight text-slate-900 tracking-tight">{product.name}</h1>
        <div className="flex items-baseline gap-4">
          <p className="text-3xl font-bold text-primary flex items-center tracking-tighter">
            <IndianRupee className="h-6 w-6 mr-1" />
            {product.pricingTiers?.[2]?.price || product.wholesalePrice} 
            <span className="text-sm font-medium text-slate-400 mx-2 tracking-normal">-</span>
            {product.pricingTiers?.[0]?.price || product.wholesalePrice}
          </p>
          <span className="text-slate-300 line-through text-lg font-bold diagonal-strike">₹{product.mrp}</span>
        </div>
        {product.margin && (
          <div className="inline-flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-emerald-700 text-xs font-bold uppercase tracking-wider">{product.margin}</p>
          </div>
        )}
      </div>

      {/* Cart Actions */}
      <div className="p-6 bg-white mb-2 flex items-center gap-4 shadow-sm">
        <div className="flex items-center bg-slate-100 rounded-2xl p-1.5 min-w-[130px] border border-slate-200">
          <button onClick={decrement} className="flex h-11 w-11 items-center justify-center text-primary active:scale-90 transition-transform hover:bg-white rounded-xl">
            <Minus className="h-5 w-5 font-bold" />
          </button>
          <div className="flex-1 text-center font-bold text-xl">{quantity}</div>
          <button onClick={increment} className="flex h-11 w-11 items-center justify-center text-primary active:scale-90 transition-transform hover:bg-white rounded-xl">
            <Plus className="h-5 w-5 font-bold" />
          </button>
        </div>
        <Button 
          onClick={handleAddToCart}
          className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 border-none text-white font-bold h-14 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-primary/20 text-lg active:scale-[0.98] transition-all"
        >
          <ShoppingCart className="h-6 w-6" />
          Add to Cart
        </Button>
      </div>

      {/* Wholesale Pricing Breakdown */}
      <div className="p-6 bg-white mb-2 shadow-sm">
        <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-5 flex items-center gap-2">
          <IndianRupee className="h-3.5 w-3.5" /> BULK PRICING TIERS
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {product.pricingTiers?.map((tier, idx) => (
            <div key={idx} className={`flex items-center justify-between sm:flex-col sm:items-start gap-3 rounded-[1.5rem] border-2 p-5 transition-all ${idx === 0 ? 'border-primary bg-orange-50/30' : 'border-slate-50 bg-white'}`}>
              <div className="flex flex-col gap-1">
                <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">{tier.range}</p>
                <h2 className="text-slate-900 text-2xl font-bold tracking-tight">₹{tier.price}</h2>
              </div>
              <Badge variant="outline" className={`text-[10px] font-bold tracking-widest ${idx === 0 ? 'bg-primary text-white border-none' : 'text-slate-400 border-slate-200'}`}>
                {idx === 0 ? 'MOST POPULAR' : 'SAVE MORE'}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory & MOQ Info */}
      <div className="flex flex-col sm:flex-row gap-3 p-6 bg-white mb-2 shadow-sm">
        <div className="flex flex-1 items-center gap-4 rounded-3xl p-5 bg-slate-50/50 border border-slate-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-primary shadow-inner">
            <Package className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Inventory</p>
            <p className="text-slate-900 text-lg font-bold tracking-tight">{product.stock}+ Units</p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-4 rounded-3xl p-5 bg-slate-50/50 border border-slate-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-primary shadow-inner">
            <ShoppingCart className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Min. Commitment</p>
            <p className="text-slate-900 text-lg font-bold tracking-tight">{product.moq} Units</p>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-6 bg-white mb-2 shadow-sm rounded-t-[2.5rem]">
        <h3 className="text-lg font-bold mb-4 tracking-tight">Item Specifications</h3>
        <p className="text-sm text-slate-500 leading-relaxed font-medium mb-8">
          {product.description}
        </p>
        <div className="grid grid-cols-1 gap-4 bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">Wholesale Pack</span>
            <span className="font-bold text-slate-900">{product.packSize}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">Shelf Life</span>
            <span className="font-bold text-slate-900">{product.shelfLife}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">Storage</span>
            <span className="font-bold text-slate-900">{product.storage}</span>
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      <div className="p-6 mt-4 space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-orange-500" />
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Recommended for Your Shop</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {recommendedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* Delivery Info */}
      <div className="p-6 bg-white mb-8">
        <div className="flex items-center gap-5 p-6 rounded-3xl bg-emerald-50 border border-emerald-100">
          <div className="bg-emerald-500 p-3 rounded-2xl text-white shadow-lg shadow-emerald-200">
            <Truck className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-base font-bold text-emerald-900 leading-none tracking-tight">Express Delivery</h4>
            <p className="text-[11px] text-emerald-600 font-bold mt-2 uppercase tracking-wider">Arriving Tomorrow Morning</p>
          </div>
        </div>
      </div>
    </div>
  );
}
