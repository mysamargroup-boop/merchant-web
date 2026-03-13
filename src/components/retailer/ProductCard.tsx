"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, IndianRupee, Tag } from "lucide-react";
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
      className="bg-white group relative"
      onClick={handleCardClick}
    >
      {/* Mobile Landscape Layout (1 column) | Desktop Grid Layout */}
      <div className="flex flex-row sm:flex-col items-stretch p-3 sm:p-4 gap-4 cursor-pointer active:bg-slate-50 transition-colors border-b sm:border-none">
        
        {/* Image Container - Strictly Rounded Corner with Shadow */}
        <div className="relative w-32 sm:w-full aspect-square bg-white shrink-0 overflow-hidden rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-500 rounded-2xl"
          />
          {product.wholesalePrice < product.mrp * 0.90 && (
            <div className="absolute top-2 left-2 bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase z-10 shadow-sm">
              SUPER DEAL
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="flex flex-col flex-1 min-w-0 justify-between py-1">
          <div>
            <div className="flex flex-col gap-0.5 mb-2">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-[9px] font-black text-primary uppercase tracking-widest bg-orange-50 px-1.5 rounded">{product.category}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{product.brand}</span>
              </div>
              <h3 className="text-sm sm:text-base font-black text-slate-800 leading-tight line-clamp-2">
                {product.name}
              </h3>
            </div>
            
            {/* Price Row: Sale Price Left | MRP Right (Diagonal Strikethrough) */}
            <div className="flex items-center gap-3 mb-2">
              <p className="text-lg sm:text-xl font-black text-primary flex items-center">
                <IndianRupee className="h-4 w-4" />
                {product.wholesalePrice}
              </p>
              <p className="text-xs text-slate-400 font-bold diagonal-strike">
                ₹{product.mrp}
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-500">
              <Package className="h-3 w-3 text-orange-500" />
              MOQ: <span className="text-slate-900">{product.moq} units</span>
            </div>
          </div>

          <div className="mt-3 flex gap-2">
            <Button 
              onClick={handleAddToCart}
              className="flex-1 h-9 rounded-xl text-[10px] font-black bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all active:scale-95"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}