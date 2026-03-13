"use client"

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { INITIAL_PRODUCTS } from "@/lib/data-mock";
import { useStore } from "@/lib/store";
import { 
  ChevronLeft, 
  Share2, 
  Heart, 
  ShoppingCart, 
  IndianRupee, 
  Package, 
  Truck,
  Clock,
  Minus,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const addToCart = useStore((state) => state.addToCart);
  
  const product = INITIAL_PRODUCTS.find(p => p.id === id);
  const [quantity, setQuantity] = useState(product?.moq || 1);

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
      {/* Header */}
      <nav className="sticky top-0 z-50 flex items-center bg-white border-b p-4 justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => router.back()} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <h2 className="text-base font-black">Product Details</h2>
        </div>
        <div className="flex gap-4">
          <button className="text-slate-700 p-1"><Share2 className="h-5 w-5" /></button>
          <button className="text-slate-700 p-1"><Heart className="h-5 w-5" /></button>
        </div>
      </nav>

      {/* Image Section */}
      <div className="bg-white overflow-hidden h-[40vh] relative flex items-center justify-center">
        <Image 
          src={product.imageUrl} 
          alt={product.name}
          width={800}
          height={800}
          className="h-full w-full object-contain p-8"
        />
        <div className="absolute bottom-4 right-4 bg-slate-900/60 text-white text-[10px] font-black px-2 py-1 rounded-full">1/4</div>
      </div>

      {/* Product Header Info */}
      <div className="px-4 py-6 bg-white mb-2 space-y-3">
        <div className="flex items-center gap-2">
          <Badge className="bg-orange-100 text-orange-600 border-none text-[10px] font-black uppercase rounded-lg px-2">BEST SELLER</Badge>
          <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">{product.brand}</span>
        </div>
        <h1 className="text-xl font-black leading-tight text-slate-900">{product.name}</h1>
        <div className="flex items-baseline gap-3">
          <p className="text-2xl font-black text-primary flex items-center">
            <IndianRupee className="h-5 w-5" />
            {product.pricingTiers?.[2]?.price || product.wholesalePrice} - 
            <IndianRupee className="h-5 w-5 ml-1" />
            {product.pricingTiers?.[0]?.price || product.wholesalePrice}
          </p>
          <span className="text-slate-400 line-through text-sm font-bold">₹{product.mrp}</span>
        </div>
        <p className="text-emerald-600 text-xs font-black uppercase tracking-wide">{product.margin}</p>
      </div>

      {/* Wholesale Pricing Breakdown */}
      <div className="p-4 bg-white mb-2">
        <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-4">WHOLESALE PRICING</h3>
        <div className="grid grid-cols-3 gap-3">
          {product.pricingTiers?.map((tier, idx) => (
            <div key={idx} className={`flex flex-col gap-1 rounded-2xl border-2 p-3 ${idx === 0 ? 'border-primary bg-orange-50/30' : 'border-slate-50 bg-white'}`}>
              <IndianRupee className={`h-4 w-4 ${idx === 0 ? 'text-primary' : 'text-slate-300'}`} />
              <h2 className="text-slate-900 text-base font-black leading-tight">₹{tier.price}</h2>
              <p className="text-slate-400 text-[9px] font-bold uppercase tracking-tighter">{tier.range}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory & MOQ Info */}
      <div className="flex gap-3 p-4 bg-white mb-2">
        <div className="flex flex-1 items-center gap-3 rounded-2xl p-4 bg-slate-50/50 border border-slate-100">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-primary">
            <Package className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <p className="text-slate-400 text-[10px] font-bold uppercase">Stock</p>
            <p className="text-slate-900 text-sm font-black">{product.stock}+ Units</p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-3 rounded-2xl p-4 bg-slate-50/50 border border-slate-100">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-primary">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <p className="text-slate-400 text-[10px] font-bold uppercase">Min Order</p>
            <p className="text-slate-900 text-sm font-black">{product.moq} Units</p>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 bg-white mb-2">
        <h3 className="text-sm font-black mb-3">Product Description</h3>
        <p className="text-xs text-slate-500 leading-relaxed font-medium mb-6">
          {product.description}
        </p>
        <div className="space-y-4">
          <div className="flex justify-between py-1 text-xs">
            <span className="text-slate-400 font-bold uppercase tracking-widest">Pack Size</span>
            <span className="font-black text-slate-900">{product.packSize}</span>
          </div>
          <div className="flex justify-between py-1 text-xs">
            <span className="text-slate-400 font-bold uppercase tracking-widest">Shelf Life</span>
            <span className="font-black text-slate-900">{product.shelfLife}</span>
          </div>
          <div className="flex justify-between py-1 text-xs">
            <span className="text-slate-400 font-bold uppercase tracking-widest">Storage</span>
            <span className="font-black text-slate-900">{product.storage}</span>
          </div>
        </div>
      </div>

      {/* Delivery Info */}
      <div className="p-4 bg-white">
        <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <Truck className="h-6 w-6 text-primary" />
          <div>
            <h4 className="text-sm font-black">Delivery by Tomorrow</h4>
            <p className="text-[10px] text-slate-500 font-bold mt-1">Free delivery on orders above ₹2000</p>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-[100] shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="max-w-screen-md mx-auto flex items-center gap-4">
          <div className="flex items-center bg-slate-100 rounded-xl p-1 min-w-[120px]">
            <button onClick={decrement} className="flex h-10 w-10 items-center justify-center text-primary active:scale-90 transition-transform">
              <Minus className="h-5 w-5 font-bold" />
            </button>
            <div className="flex-1 text-center font-black text-lg">{quantity}</div>
            <button onClick={increment} className="flex h-10 w-10 items-center justify-center text-primary active:scale-90 transition-transform">
              <Plus className="h-5 w-5 font-bold" />
            </button>
          </div>
          <Button 
            onClick={handleAddToCart}
            className="flex-1 bg-primary text-white font-black h-12 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
          >
            <ShoppingCart className="h-5 w-5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
