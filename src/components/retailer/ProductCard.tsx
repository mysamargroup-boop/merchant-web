
"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ShoppingCart, Info } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [qty, setQty] = useState(product.moq);
  const addToCart = useStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast({
      title: "Added to Cart",
      description: `${qty} units of ${product.name} added.`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <Card className="overflow-hidden group bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 flex flex-col h-full shadow-sm hover:shadow-md transition-all">
        <div className="relative w-full aspect-square bg-slate-50 dark:bg-slate-800">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-cover p-2 group-hover:scale-105 transition-transform duration-500"
            data-ai-hint={product.category}
          />
          {product.wholesalePrice < product.mrp * 0.9 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
              {Math.round((1 - product.wholesalePrice / product.mrp) * 100)}% OFF
            </div>
          )}
        </div>
        <CardContent className="p-3 flex flex-col flex-1">
          <p className="text-[10px] font-bold text-primary/70 uppercase tracking-wider mb-1">{product.category}</p>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-tight min-h-[40px]">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{product.packSize}</p>
          
          <div className="mt-3 flex flex-col">
            <p className="text-lg font-black text-primary">₹{product.wholesalePrice}</p>
            <p className="text-[10px] text-slate-400 line-through">₹{product.mrp}</p>
          </div>
          
          <div className="mt-auto pt-3 flex flex-col gap-2">
            <div className="flex items-center gap-1 text-[10px] font-medium text-slate-600 dark:text-slate-300">
              <Info className="h-3 w-3 text-primary" />
              MOQ: Min {product.moq} units
            </div>
            <Button 
              onClick={handleAddToCart}
              className="w-full bg-primary hover:bg-primary/90 text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95"
            >
              <ShoppingCart className="h-3 w-3" />
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
