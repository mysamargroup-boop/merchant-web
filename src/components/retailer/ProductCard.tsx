"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, IndianRupee, Tag, Info } from "lucide-react";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const addToCart = useStore((state) => state.addToCart);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.moq);
    toast({
      title: "Added to Cart",
      description: `${product.moq} units of ${product.name} added.`,
    });
  };

  const handleCardClick = () => {
    router.push(`/retailer/product/${product.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-white group relative w-full"
      onClick={handleCardClick}
    >
      {/* Mobile Landscape Layout (1 column) | Desktop Grid Layout */}
      <div className="flex flex-row sm:flex-col items-stretch p-4 sm:p-5 gap-5 cursor-pointer active:bg-slate-50 transition-all duration-300 border-b sm:border-none">
        
        {/* Image Container - Strictly Rounded Corner with Shadow */}
        <div className="relative w-36 sm:w-full aspect-square bg-slate-50/50 shrink-0 overflow-hidden rounded-3xl border border-slate-100 flex items-center justify-center p-3 shadow-sm group-hover:shadow-md transition-shadow">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-4 group-hover:scale-110 transition-transform duration-500 rounded-3xl"
          />
          {product.wholesalePrice < product.mrp * 0.90 && (
            <div className="absolute top-3 left-3 bg-primary text-white text-[8px] font-black px-2 py-0.5 rounded-lg uppercase z-10 shadow-lg tracking-widest border border-white/20">
              SUPER DEAL
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="flex flex-col flex-1 min-w-0 justify-between">
          <div>
            <div className="flex flex-col gap-1 mb-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[9px] font-black text-primary uppercase tracking-[0.15em] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">{product.category}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{product.brand}</span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight line-clamp-2 tracking-tight">
                {product.name}
              </h3>
            </div>
            
            {/* Price Row: Sale Price Left | MRP Right (Diagonal Strikethrough) */}
            <div className="flex items-end gap-3 mb-4">
              <p className="text-xl sm:text-2xl font-black text-primary flex items-center tracking-tighter">
                <IndianRupee className="h-4 w-4 mr-0.5" />
                {product.wholesalePrice}
              </p>
              <div className="flex flex-col mb-0.5">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">MRP</p>
                <p className="text-xs text-slate-300 font-bold diagonal-strike leading-none">
                  ₹{product.mrp}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
               <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-600 bg-slate-100/50 px-2 py-1 rounded-lg border border-slate-100">
                  <Package className="h-3.5 w-3.5 text-primary" />
                  MOQ: <span className="text-slate-900">{product.moq} units</span>
               </div>
               {product.margin && (
                 <div className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100">
                    {product.margin}
                 </div>
               )}
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <Button 
              onClick={handleAddToCart}
              className="flex-1 h-11 rounded-2xl text-[11px] font-black bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20 transition-all active:scale-95 uppercase tracking-widest gap-2"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button 
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-2xl border-slate-200 text-slate-400 hover:text-primary transition-all"
            >
              <Info className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}