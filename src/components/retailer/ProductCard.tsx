"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [qty, setQty] = useState(product.moq);

  const increment = () => setQty(prev => prev + 1);
  const decrement = () => setQty(prev => Math.max(product.moq, prev - 1));

  return (
    <Card className="overflow-hidden group flex flex-col hover:shadow-md transition-shadow">
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <Image 
          src={product.imageUrl} 
          alt={product.name}
          fill
          className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          data-ai-hint={product.category}
        />
        {product.stock < 20 && (
          <Badge variant="destructive" className="absolute top-2 left-2 text-[10px]">
            Low Stock
          </Badge>
        )}
      </div>
      <CardContent className="p-3 flex-1">
        <div className="mb-1">
          <span className="text-[10px] font-bold text-accent uppercase tracking-wider">{product.category}</span>
        </div>
        <h3 className="font-semibold text-sm line-clamp-2 min-h-[40px] mb-1 leading-tight">{product.name}</h3>
        <p className="text-xs text-muted-foreground mb-2">{product.packSize}</p>
        
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-primary">₹{product.wholesalePrice}</span>
          <span className="text-[10px] text-muted-foreground line-through">MRP ₹{product.mrp}</span>
        </div>
        <p className="text-[10px] text-accent font-semibold">Min Order: {product.moq} units</p>
      </CardContent>
      <CardFooter className="p-3 pt-0 flex flex-col gap-2">
        <div className="flex items-center justify-between w-full bg-slate-50 rounded-md p-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={decrement} disabled={qty <= product.moq}>
            <Minus className="h-3 w-3" />
          </Button>
          <span className="text-sm font-bold">{qty}</span>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={increment}>
            <Plus className="h-3 w-3" />
          </Button>
        </div>
        <Button className="w-full bg-primary hover:bg-primary/90 text-sm h-9">
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}