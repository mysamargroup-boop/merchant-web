"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Info } from "lucide-react";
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
      <Card className="overflow-hidden bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 flex flex-col h-full shadow-sm">
        <div className="relative w-full aspect-square bg-slate-50 dark:bg-slate-800">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-cover p-2"
          />
          {product.wholesalePrice < product.mrp * 0.9 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded uppercase">
              {Math.round((1 - product.wholesalePrice / product.mrp) * 100)}% OFF
            </div>
          )}
        </div>
        <CardContent className="p-3 flex flex-col flex-1">
          <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 leading-tight mb-1 truncate">
            {product.name}
          </h3>
          <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase">{product.packSize}</p>
          
          <div className="mt-auto">
            <p className="text-xl font-black text-primary leading-none">₹{product.wholesalePrice}</p>
            <p className="text-[10px] text-slate-400 line-through font-bold mt-1">₹{product.mrp}</p>
            
            <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
              <span className="material-symbols-outlined text-[14px]">inventory_2</span>
              MOQ: Min {product.moq} units
            </div>

            <Button 
              onClick={handleAddToCart}
              variant={product.id === 'p1' ? 'outline' : 'default'}
              className={`w-full mt-3 h-10 rounded-xl text-xs font-black flex items-center justify-center gap-1 transition-all active:scale-95 ${
                product.id === 'p1' 
                  ? 'border-primary/20 bg-primary/5 text-primary hover:bg-primary/10' 
                  : 'bg-primary hover:bg-primary/90 text-white'
              }`}
            >
              {product.id !== 'p1' && <ShoppingCart className="h-3.5 w-3.5" />}
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}