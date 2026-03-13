"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, IndianRupee } from "lucide-react";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product, product.moq);
    toast({
      title: "Added to Cart",
      description: `${product.moq} units of ${product.name} added.`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Card className="overflow-hidden bg-white dark:bg-slate-900 border-none flex flex-row sm:flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300 rounded-[2rem]">
        {/* Image Container */}
        <div className="relative w-36 sm:w-full aspect-square bg-slate-50 dark:bg-slate-800 shrink-0 overflow-hidden m-2 rounded-2xl">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-cover p-2 hover:scale-105 transition-transform duration-500"
          />
          {product.wholesalePrice < product.mrp * 0.95 && (
            <div className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase z-10 shadow-lg shadow-orange-200">
              {Math.round((1 - product.wholesalePrice / product.mrp) * 100)}% OFF
            </div>
          )}
        </div>

        {/* Content Container */}
        <CardContent className="p-4 flex flex-col flex-1 min-w-0">
          <div className="flex-1">
            <h3 className="text-base font-black text-slate-800 dark:text-slate-100 leading-tight mb-1 truncate">
              {product.name}
            </h3>
            <p className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-wider">{product.packSize}</p>
            
            <div className="flex items-center gap-2 mb-3">
              <p className="text-xl font-black text-orange-500 flex items-center">
                <IndianRupee className="h-4 w-4" />
                {product.wholesalePrice}
              </p>
              <p className="text-xs text-slate-400 line-through font-bold">
                ₹{product.mrp}
              </p>
            </div>
            
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 bg-slate-50 p-2 rounded-xl">
              <Package className="h-3.5 w-3.5 text-orange-500" />
              MOQ: <span className="text-slate-900">{product.moq} units</span>
            </div>
          </div>

          <Button 
            onClick={(e) => {
              e.preventDefault();
              handleAddToCart();
            }}
            className="w-full mt-4 h-11 rounded-2xl text-[12px] font-black flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-100 active:scale-95 transition-all"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}