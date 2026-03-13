
"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, IndianRupee, Heart } from "lucide-react";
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
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const isInWishlist = useStore((state) => state.isInWishlist(product.id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.moq);
    toast({
      title: "Added to Cart",
      description: `${product.moq} units of ${product.name} added.`,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
    toast({
      title: isInWishlist ? "Removed from Wishlist" : "Added to Wishlist",
      description: product.name,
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
      whileHover={{ y: -2 }}
      className="bg-white group relative w-full h-full overflow-hidden transition-all flex flex-col border-r border-b border-slate-100 last:border-r-0"
      onClick={handleCardClick}
    >
      <div className="flex flex-col p-5 gap-4 cursor-pointer active:bg-slate-50 transition-all duration-300 h-full">
        
        {/* Rounded Image Section */}
        <div className="relative w-full aspect-square bg-slate-50/50 shrink-0 overflow-hidden rounded-[2rem] border border-slate-100 flex items-center justify-center p-4 shadow-sm group-hover:shadow-md transition-shadow">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          />
          <button 
            onClick={handleToggleWishlist}
            className={`absolute top-3 right-3 p-2.5 rounded-full z-10 shadow-lg border-2 border-white transition-all active:scale-90 ${isInWishlist ? 'bg-orange-500 text-white' : 'bg-white/90 text-slate-400 hover:text-orange-500'}`}
          >
            <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
          {product.wholesalePrice < product.mrp * 0.90 && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded-lg uppercase z-10 shadow-lg tracking-widest border border-white/20">
              OFFER
            </div>
          )}
        </div>

        {/* Info Container with Flexible Spacing */}
        <div className="flex flex-col flex-1">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black text-orange-600 uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">
                {product.category}
              </span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">
                {product.brand}
              </span>
            </div>
            
            <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-tight line-clamp-2 tracking-tight min-h-[3rem]">
              {product.name}
            </h3>
          </div>

          {/* Pricing and Action - Anchored to bottom */}
          <div className="mt-auto pt-4 space-y-4">
            <div className="flex items-baseline justify-between">
              <p className="text-xl sm:text-2xl font-black text-orange-600 flex items-center tracking-tighter">
                <IndianRupee className="h-4 w-4 mr-0.5" />
                {product.wholesalePrice.toLocaleString()}
              </p>
              <div className="flex flex-col items-end">
                <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">MRP</span>
                <span className="text-xs text-slate-300 font-bold diagonal-strike leading-none">
                  ₹{product.mrp.toLocaleString()}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-1.5 text-[9px] font-black text-slate-600 bg-slate-100/50 px-2 py-1 rounded-lg border border-slate-100">
                  <Package className="h-3 w-3 text-orange-500" />
                  MOQ: {product.moq}
               </div>
               {product.margin && (
                 <div className="text-[9px] font-black text-emerald-600 uppercase tracking-tighter">
                    {product.margin}
                 </div>
               )}
            </div>

            <Button 
              onClick={handleAddToCart}
              className="w-full h-12 rounded-2xl text-[10px] font-black bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90 text-white shadow-xl shadow-orange-100 transition-all active:scale-95 uppercase tracking-widest gap-2 border-none"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
