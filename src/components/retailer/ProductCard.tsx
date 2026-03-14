"use client"

import Image from "next/image";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ShoppingCart, IndianRupee, Heart, Zap } from "lucide-react";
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
  };

  const handleCardClick = () => {
    router.push(`/retailer/product/${product.id}`);
  };

  const savings = product.mrp - product.wholesalePrice;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="bg-white group relative w-full h-full overflow-hidden transition-all flex flex-col border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-orange-500/5 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="flex flex-row sm:flex-col p-3 sm:p-4 gap-3 sm:gap-4 h-full">
        {/* Responsive Image Container: Landscape on Mobile, Portrait on Desktop */}
        <div className="relative w-24 h-24 sm:w-full sm:aspect-square bg-slate-50/50 shrink-0 overflow-hidden rounded-xl border border-slate-100 flex items-center justify-center p-2 shadow-sm group-hover:shadow-md transition-shadow">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-2 sm:p-4 group-hover:scale-105 transition-transform duration-500"
          />
          <button 
            onClick={handleToggleWishlist}
            className={`absolute top-1 right-1 sm:top-2 sm:right-2 p-1.5 sm:p-2 rounded-full z-10 shadow-lg border-2 border-white transition-all active:scale-90 ${isInWishlist ? 'bg-orange-500 text-white' : 'bg-white/90 text-slate-400 hover:text-orange-500'}`}
          >
            <Heart className={`h-3 w-3 sm:h-4 sm:w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
          
          {/* Best Price Hint */}
          <div className="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 bg-slate-900/80 backdrop-blur-sm text-white px-1.5 py-0.5 rounded text-[7px] sm:text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
            <Zap className="h-2 w-2 text-yellow-400 fill-current" />
            As low as ₹{product.pricingTiers?.[product.pricingTiers.length - 1]?.price || product.wholesalePrice}
          </div>
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[7px] sm:text-[8px] font-black text-orange-600 uppercase tracking-widest bg-orange-50 px-1 py-0.5 rounded border border-orange-100">
                {product.category}
              </span>
              <span className="text-[7px] sm:text-[8px] font-bold text-slate-400 uppercase tracking-widest truncate">
                {product.brand}
              </span>
            </div>
            
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight line-clamp-2 tracking-tight sm:min-h-[2.5rem]">
              {product.name}
            </h3>
          </div>

          <div className="mt-1 flex items-center flex-wrap gap-x-2 gap-y-1">
            <div className="flex items-center gap-1">
              <p className="text-base sm:text-lg font-black text-orange-600 flex items-center tracking-tighter">
                <IndianRupee className="h-3 w-3 mr-0.5" />
                {product.wholesalePrice.toLocaleString()}
              </p>
              <span className="text-[9px] sm:text-xs text-slate-300 font-bold diagonal-strike">
                ₹{product.mrp.toLocaleString()}
              </span>
            </div>
            {savings > 0 && (
              <span className="text-[7px] sm:text-[9px] font-black text-emerald-600 uppercase bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                Save ₹{savings}
              </span>
            )}
          </div>
          
          <div className="mt-auto pt-3 flex items-center justify-between gap-2 overflow-hidden">
             <div className="hidden sm:flex items-center gap-1 text-[8px] font-black text-slate-500 uppercase tracking-tighter shrink-0">
                MOQ: {product.moq}
             </div>
             <Button 
              onClick={handleAddToCart}
              className="flex-1 h-9 sm:h-10 rounded-lg text-[9px] sm:text-xs font-black bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90 text-white shadow-lg transition-all active:scale-95 uppercase tracking-widest gap-1.5 truncate border-none"
            >
              <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Add to Cart</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
