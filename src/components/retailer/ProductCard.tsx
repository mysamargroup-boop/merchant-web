"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, IndianRupee } from "lucide-react";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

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
      className="bg-white group"
      onClick={handleCardClick}
    >
      <div className="flex flex-row sm:flex-col h-full items-center p-3 sm:p-4 gap-4 cursor-pointer active:bg-slate-50 transition-colors">
        {/* Image Container - Landscape on Mobile */}
        <div className="relative w-24 sm:w-full aspect-square bg-white shrink-0 overflow-hidden rounded-2xl border border-slate-100">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
          />
          {product.wholesalePrice < product.mrp * 0.90 && (
            <div className="absolute top-1 left-1 bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase z-10">
              DEAL
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex-1">
            <div className="flex flex-col gap-0.5 mb-1.5">
              <h3 className="text-xs sm:text-sm font-black text-slate-800 leading-tight line-clamp-2">
                {product.name}
              </h3>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{product.packSize}</p>
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <p className="text-base sm:text-lg font-black text-primary flex items-center">
                <IndianRupee className="h-3.5 w-3.5" />
                {product.wholesalePrice}
              </p>
              <p className="text-[10px] text-slate-400 line-through font-bold">
                ₹{product.mrp}
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-[9px] font-black text-slate-500">
              <Package className="h-3 w-3 text-orange-500" />
              MOQ: <span className="text-slate-900">{product.moq} units</span>
            </div>
          </div>

          <Button 
            onClick={handleAddToCart}
            className="w-full mt-3 h-8 sm:h-9 rounded-xl text-[10px] font-black bg-primary hover:bg-primary/90 text-white transition-all"
          >
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
