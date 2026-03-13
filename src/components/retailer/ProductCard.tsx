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
      className="bg-white group relative w-full overflow-hidden"
      onClick={handleCardClick}
    >
      {/* Landscape Style for Mobile | Responsive Grid for Desktop */}
      <div className="flex flex-row sm:flex-col items-stretch p-4 sm:p-5 gap-5 cursor-pointer active:bg-slate-50 transition-all duration-300 border-b sm:border-none">
        
        {/* Rounded Image Section */}
        <div className="relative w-32 sm:w-full aspect-square bg-slate-50/50 shrink-0 overflow-hidden rounded-2xl border border-slate-100 flex items-center justify-center p-2 shadow-sm group-hover:shadow-md transition-shadow">
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            className="object-contain p-3 group-hover:scale-105 transition-transform duration-500 rounded-2xl"
          />
          <button 
            onClick={handleToggleWishlist}
            className={`absolute top-2 right-2 p-1.5 rounded-full z-10 shadow-lg border-2 border-white transition-all ${isInWishlist ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-400 hover:text-red-500'}`}
          >
            <Heart className={`h-3 w-3 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
          {product.wholesalePrice < product.mrp * 0.90 && (
            <div className="absolute top-2 left-2 bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded-lg uppercase z-10 shadow-lg tracking-widest border border-white/20">
              OFFER
            </div>
          )}
        </div>

        {/* Product Info Section */}
        <div className="flex flex-col flex-1 min-w-0 justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black text-primary uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">
                {product.category}
              </span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">
                {product.brand}
              </span>
            </div>
            <h3 className="text-sm sm:text-lg font-black text-slate-900 leading-tight line-clamp-2 tracking-tight">
              {product.name}
            </h3>
            
            {/* Price Layout: Sale Price Left | MRP Right (Diagonal) */}
            <div className="flex items-baseline gap-3 pt-1">
              <p className="text-lg sm:text-2xl font-black text-primary flex items-center tracking-tighter">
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
            
            <div className="flex flex-wrap items-center gap-2 pt-1">
               <div className="flex items-center gap-1.5 text-[9px] font-black text-slate-600 bg-slate-100/50 px-2 py-1 rounded-lg border border-slate-100">
                  <Package className="h-3 w-3 text-primary" />
                  MOQ: {product.moq}
               </div>
               {product.margin && (
                 <div className="flex items-center gap-1.5 text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100 uppercase tracking-tighter">
                    {product.margin}
                 </div>
               )}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button 
              onClick={handleAddToCart}
              className="flex-1 h-10 rounded-xl text-[10px] font-black bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all active:scale-95 uppercase tracking-widest gap-2"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button 
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-xl border-slate-200 text-slate-400 hover:text-primary transition-all"
            >
              <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-primary text-primary' : ''}`} />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
