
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
      className="bg-white group relative w-full h-full overflow-hidden transition-all flex flex-col"
      onClick={handleCardClick}
    >
      <div className="flex flex-row sm:flex-col items-stretch p-4 sm:p-5 gap-5 cursor-pointer active:bg-slate-50 transition-all duration-300 border-b sm:border-none flex-1">
        
        {/* Rounded Image Section */}
        <div className="relative w-32 sm:w-full aspect-square bg-slate-50/50 shrink-0 overflow-hidden rounded-3xl border border-slate-100 flex items-center justify-center p-2 shadow-sm group-hover:shadow-md transition-shadow">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-3 group-hover:scale-105 transition-transform duration-500 rounded-3xl"
          />
          <button 
            onClick={handleToggleWishlist}
            className={`absolute top-2 right-2 p-2 rounded-full z-10 shadow-lg border-2 border-white transition-all active:scale-90 ${isInWishlist ? 'bg-orange-500 text-white' : 'bg-white/90 text-slate-400 hover:text-orange-500'}`}
          >
            <Heart className={`h-3.5 w-3.5 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
          {product.wholesalePrice < product.mrp * 0.90 && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded-lg uppercase z-10 shadow-lg tracking-widest border border-white/20">
              OFFER
            </div>
          )}
        </div>

        {/* Product Info Section */}
        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex-1 space-y-1.5 flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[9px] font-black text-orange-600 uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">
                {product.category}
              </span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">
                {product.brand}
              </span>
            </div>
            
            {/* Fixed height for alignment across rows */}
            <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-tight line-clamp-2 tracking-tight min-h-[2.5rem] sm:min-h-[3rem]">
              {product.name}
            </h3>
            
            {/* Metadata Section - Pushed to Bottom of Info Area */}
            <div className="mt-auto pt-2">
              <div className="flex items-baseline gap-3">
                <p className="text-lg sm:text-2xl font-black text-orange-600 flex items-center tracking-tighter">
                  <IndianRupee className="h-4 w-4 mr-0.5" />
                  {product.wholesalePrice.toLocaleString()}
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">MRP</span>
                  <span className="text-xs text-slate-300 font-bold diagonal-strike leading-none">
                    ₹{product.mrp.toLocaleString()}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 pt-2">
                 <div className="flex items-center gap-1.5 text-[9px] font-black text-slate-600 bg-slate-100/50 px-2 py-1 rounded-lg border border-slate-100">
                    <Package className="h-3 w-3 text-orange-500" />
                    MOQ: {product.moq}
                 </div>
                 {product.margin && (
                   <div className="flex items-center gap-1.5 text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100 uppercase tracking-tighter">
                      {product.margin}
                   </div>
                 )}
              </div>
            </div>
          </div>

          {/* Action Button - Always at the Very Bottom of Card */}
          <div className="mt-4 flex gap-2">
            <Button 
              onClick={handleAddToCart}
              className="flex-1 h-11 rounded-2xl text-[10px] font-black bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90 text-white shadow-lg shadow-orange-100 transition-all active:scale-95 uppercase tracking-widest gap-2 border-none"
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
