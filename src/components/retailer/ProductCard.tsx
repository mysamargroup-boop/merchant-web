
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
      {/* Container: Row on mobile (Landscape), Col on Tablet/Desktop */}
      <div className="flex flex-row sm:flex-col p-3 sm:p-5 gap-3 sm:gap-4 cursor-pointer active:bg-slate-50 transition-all duration-300 h-full">
        
        {/* Rounded Image Section */}
        <div className="relative w-24 h-24 sm:w-full sm:aspect-square bg-slate-50/50 shrink-0 overflow-hidden rounded-[1.25rem] sm:rounded-[2rem] border border-slate-100 flex items-center justify-center p-2 sm:p-3 shadow-sm group-hover:shadow-md transition-shadow">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-2 sm:p-4 group-hover:scale-105 transition-transform duration-500"
          />
          <button 
            onClick={handleToggleWishlist}
            className={`absolute top-1.5 right-1.5 sm:top-3 sm:right-3 p-1.5 sm:p-2.5 rounded-full z-10 shadow-lg border-2 border-white transition-all active:scale-90 ${isInWishlist ? 'bg-orange-500 text-white' : 'bg-white/90 text-slate-400 hover:text-orange-500'}`}
          >
            <Heart className={`h-3 w-3 sm:h-4 sm:w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
          {product.wholesalePrice < product.mrp * 0.90 && (
            <div className="absolute top-1.5 left-1.5 sm:top-4 sm:left-4 bg-gradient-to-r from-orange-500 to-red-600 text-white text-[6px] sm:text-[8px] font-black px-1 py-0.5 rounded uppercase z-10 shadow-lg tracking-widest border border-white/20">
              OFFER
            </div>
          )}
        </div>

        {/* Info Container */}
        <div className="flex flex-col flex-1 min-w-0 justify-between">
          <div className="space-y-1 sm:space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="text-[7px] sm:text-[9px] font-black text-orange-600 uppercase tracking-widest bg-orange-50 px-1 py-0.5 rounded border border-orange-100">
                {product.category}
              </span>
              <span className="text-[7px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">
                {product.brand}
              </span>
            </div>
            
            <h3 className="text-xs sm:text-base font-semibold text-slate-900 leading-tight line-clamp-2 tracking-tight sm:min-h-[3rem]">
              {product.name}
            </h3>
          </div>

          {/* Pricing and Action - Anchored to bottom */}
          <div className="mt-2 sm:mt-4 space-y-2 sm:space-y-3">
            <div className="flex items-end justify-between gap-2">
              <div className="flex flex-col">
                <p className="text-base sm:text-2xl font-black text-orange-600 flex items-center tracking-tighter leading-none">
                  <IndianRupee className="h-3 sm:h-4 w-3 sm:w-4 mr-0.5" />
                  {product.wholesalePrice.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[6px] sm:text-[8px] text-slate-400 font-bold uppercase tracking-wider">MRP</span>
                  <span className="text-[8px] sm:text-xs text-slate-300 font-bold diagonal-strike leading-none">
                    ₹{product.mrp.toLocaleString()}
                  </span>
                </div>
              </div>
              
              {product.margin && (
                <div className="text-[7px] sm:text-[9px] font-black text-emerald-600 uppercase tracking-tighter mb-0.5">
                  {product.margin}
                </div>
              )}
            </div>
            
            <div className="flex items-center justify-between gap-2">
               <div className="flex items-center gap-1 text-[7px] sm:text-[9px] font-black text-slate-600 bg-slate-100/50 px-1.5 py-0.5 rounded-lg border border-slate-100 whitespace-nowrap">
                  <Package className="h-2.5 w-2.5 text-orange-500" />
                  MOQ: {product.moq}
               </div>
               
               <Button 
                onClick={handleAddToCart}
                className="flex-1 h-8 sm:h-11 rounded-lg sm:rounded-2xl text-[8px] sm:text-[10px] font-black bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90 text-white shadow-lg shadow-orange-100 transition-all active:scale-95 uppercase tracking-widest gap-1.5 border-none px-2"
              >
                <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
                Add
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
