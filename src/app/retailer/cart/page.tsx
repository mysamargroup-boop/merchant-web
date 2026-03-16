
"use client"

import { useStore } from "@/lib/store";
import { Trash2, ShoppingBag, FileText, ChevronLeft, CreditCard, ShieldCheck, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateInvoicePDF } from "@/lib/invoice-generator";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart } = useStore();
  const [deliveryTime, setDeliveryTime] = useState<string>("Anytime");
  
  const subtotal = cart.reduce((acc, item) => acc + (item.wholesalePrice * item.quantity), 0);
  const totalMrp = cart.reduce((acc, item) => acc + (item.mrp * item.quantity), 0);
  const savings = totalMrp - subtotal;
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  const DELIVERY_OPTIONS = [
    { id: "Morning", label: "Morning", desc: "8 AM - 12 PM" },
    { id: "Afternoon", label: "Afternoon", desc: "12 PM - 4 PM" },
    { id: "Evening", label: "Evening", desc: "4 PM - 8 PM" },
    { id: "Anytime", label: "Anytime", desc: "Flexible" }
  ];

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    const orderDetails = cart.map(item => `- ${item.name} (${item.quantity} units) @ ₹${item.wholesalePrice}`).join('\n');
    const message = `Hello Wholesale Mart!\n\nI want to place a new order:\n\n${orderDetails}\n\nSubtotal: ₹${subtotal.toLocaleString()}\nGST (18%): ₹${gst.toLocaleString()}\nTotal Amount: ₹${total.toLocaleString()}\n\nPreferred Delivery Time: *${deliveryTime}*\n\n_I am saving ₹${savings.toLocaleString()} on this wholesale purchase!_\n\nPlease confirm my order.`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    
    toast({
      title: "Generating Order...",
      description: "Redirecting to WhatsApp for confirmation.",
    });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      router.push('/retailer/order-success');
    }, 1000);
  };

  const downloadQuote = () => {
    if (cart.length === 0) return;
    
    const mockOrder = {
      id: `QUOTE-${Math.floor(Math.random() * 9000) + 1000}`,
      items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.wholesalePrice,
        total: item.wholesalePrice * item.quantity
      })),
      totalAmount: total,
      createdAt: new Date().toISOString(),
      retailerName: "Rajesh Kumar",
      retailerPhone: "+91 98765 43210",
      status: "DRAFT QUOTE"
    };

    generateInvoicePDF(mockOrder);
    
    toast({
      title: "Quote Downloaded",
      description: "A professional quote PDF has been saved to your device.",
    });
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 px-6">
        <div className="bg-slate-50 dark:bg-slate-900 p-12 rounded-[3.5rem] shadow-inner">
          <ShoppingBag className="h-20 w-20 text-slate-200 dark:text-slate-800" />
        </div>
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Your Cart is Empty</h2>
          <p className="text-slate-500 font-medium max-w-[240px] mx-auto">Browse our premium wholesale catalog to add items.</p>
        </div>
        <Link href="/retailer/catalog">
          <Button className="rounded-3xl h-14 px-10 font-black text-lg bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-xl shadow-orange-100 dark:shadow-black/20 border-none transition-all active:scale-95">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-32 px-6">
      {/* Centered Header */}
      <div className="pt-6">
        <div className="relative flex items-center justify-between h-10">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-orange-500 transition-all active:scale-95 z-10"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Back</span>
          </button>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">Order Review</h1>
          </div>
          <div className="w-12 z-10" />
        </div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] text-center mt-3">{cart.length} Wholesale Units</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 p-5 rounded-[2rem] flex items-center justify-between mb-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-500 p-2.5 rounded-2xl text-white">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-widest">Wholesale Benefit</p>
                <p className="text-sm font-bold text-emerald-900 dark:text-emerald-100">You are saving ₹{savings.toLocaleString()} on this order!</p>
              </div>
            </div>
            <div className="hidden sm:block">
               <span className="text-[10px] font-black bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full uppercase tracking-tighter">B2B Verified</span>
            </div>
          </div>

          <AnimatePresence>
            {cart.map((item) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white dark:bg-slate-900 p-5 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-black/20 flex gap-6 group hover:border-orange-100 dark:hover:border-orange-500 transition-all"
              >
                <div className="h-24 w-24 bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden shrink-0 relative border border-slate-100 dark:border-slate-700 group-hover:scale-105 transition-transform">
                  <Image src={item.imageUrl} alt={item.name} fill className="object-contain p-3" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-tight line-clamp-1 tracking-tight">{item.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-100 dark:border-slate-700">{item.packSize}</span>
                      <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-md">Save ₹{item.mrp - item.wholesalePrice} / unit</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-black text-orange-600 tracking-tighter">
                      ₹{item.wholesalePrice.toLocaleString()} 
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium ml-1 tracking-normal">x {item.quantity}</span>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-3 text-slate-300 dark:text-slate-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all active:scale-90"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Breakdown - Right Side on Desktop */}
        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/40 dark:shadow-black/40 space-y-8 sticky top-24">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 flex items-center gap-2 pb-4 border-b dark:border-slate-800">
              <CreditCard className="h-4 w-4 text-orange-500" /> Transaction Breakdown
            </h3>
            
            <div className="space-y-5">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400 font-semibold tracking-tight">Catalog MRP Total</span>
                <span className="font-bold text-slate-400 dark:text-slate-600 line-through">₹{totalMrp.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400 font-semibold tracking-tight">Wholesale Subtotal</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400 font-semibold tracking-tight">GST Analysis (18%)</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-slate-500 dark:text-slate-400 font-semibold tracking-tight">Wholesale Delivery</span>
                <span className="text-[10px] font-black bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-200 dark:border-emerald-500/30">Complimentary</span>
              </div>
              
              <div className="h-px bg-slate-50 dark:bg-slate-800 my-2" />
              
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-black text-slate-900 dark:text-white text-xl block leading-none mb-1 tracking-tight">Grand Total</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Post-Tax Payable</span>
                </div>
                <span className="font-black text-4xl text-orange-600 tracking-tighter">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Preferred Delivery Time</h4>
              <div className="grid grid-cols-2 gap-2">
                {DELIVERY_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setDeliveryTime(option.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      deliveryTime === option.id 
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-500/10 shadow-sm' 
                      : 'border-slate-200 dark:border-slate-700 hover:border-orange-200'
                    }`}
                  >
                    <p className={`text-sm font-bold ${deliveryTime === option.id ? 'text-orange-700 dark:text-orange-400' : 'text-slate-700 dark:text-slate-300'}`}>
                      {option.label}
                    </p>
                    <p className={`text-[10px] ${deliveryTime === option.id ? 'text-orange-600/80 dark:text-orange-400/80' : 'text-slate-500'}`}>
                      {option.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button 
                onClick={handlePlaceOrder}
                className="w-full h-16 rounded-3xl font-black text-base bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-95 text-white gap-3 shadow-2xl shadow-orange-200 dark:shadow-black/40 transition-all active:scale-[0.98] border-none"
              >
                <WhatsAppIcon className="h-6 w-6" /> Confirm on WhatsApp
              </Button>
              <Button 
                variant="outline"
                onClick={downloadQuote}
                className="w-full h-16 rounded-3xl font-black text-base gap-3 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all active:scale-[0.98] group"
              >
                <FileText className="h-5 w-5 text-slate-400 group-hover:text-orange-500" /> Download Quote (PDF)
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
