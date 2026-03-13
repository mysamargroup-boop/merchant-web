"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package } from "lucide-react";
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
      <Card className="overflow-hidden bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 flex flex-row sm:flex-col h-full shadow-sm hover:shadow-md transition-shadow">
        {/* Image Container - Landscape on Mobile (Square 120px) */}
        <div className="relative w-32 sm:w-full aspect-square bg-slate-50 dark:bg-slate-800 shrink-0">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-cover p-2"
          />
          {product.wholesalePrice < product.mrp * 0.95 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded uppercase z-10">
              {Math.round((1 - product.wholesalePrice / product.mrp) * 100)}% OFF
            </div>
          )}
        </div>

        {/* Content Container - Right on Mobile, Below on Desktop */}
        <CardContent className="p-3 flex flex-col flex-1 min-w-0">
          <div className="flex-1">
            <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 leading-tight mb-1 truncate">
              {product.name}
            </h3>
            <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase truncate">{product.packSize}</p>
            
            <div className="flex flex-col">
              <p className="text-lg font-black text-primary leading-none">₹{product.wholesalePrice}</p>
              <p className="text-[10px] text-slate-400 line-through font-bold mt-1">₹{product.mrp}</p>
            </div>
            
            <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
              <Package className="h-3 w-3 text-primary" />
              MOQ: Min {product.moq} units
            </div>
          </div>

          <Button 
            onClick={(e) => {
              e.preventDefault();
              handleAddToCart();
            }}
            className="w-full mt-3 h-9 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 bg-primary hover:bg-primary/90 text-white shadow-sm shadow-primary/20 active:scale-95 transition-all"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add to Cart
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}