"use client"

import { useStore } from "@/lib/store";
import { IndianRupee, Trash2, ShoppingBag, ArrowRight, MessageCircle, FileText, ChevronLeft, CreditCard, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, clearCart } = useStore();
  
  const subtotal = cart.reduce((acc, item) => acc + (item.wholesalePrice * item.quantity), 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    // Prefilled WhatsApp Message
    const orderDetails = cart.map(item => `- ${item.name} (${item.quantity} units) @ ₹${item.wholesalePrice}`).join('\n');
    const message = `Hello Wholesale Mart!\n\nI want to place an order:\n\n${orderDetails}\n\nSubtotal: ₹${subtotal}\nGST (18%): ₹${gst}\nTotal Amount: ₹${total}\n\nPlease confirm my order.`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    
    toast({
      title: "Order Placed!",
      description: "Opening WhatsApp to confirm with the wholesaler.",
    });

    window.open(whatsappUrl, '_blank');
    clearCart();
  };

  const generateSimplePDF = () => {
    window.print();
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 px-6">
        <div className="bg-slate-100 p-10 rounded-[3rem] shadow-inner">
          <ShoppingBag className="h-20 w-20 text-slate-300" />
        </div>
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Your Cart is Empty</h2>
          <p className="text-slate-500 font-medium max-w-[240px] mx-auto">Looks like you haven't added any wholesale products yet.</p>
        </div>
        <Link href="/retailer/catalog">
          <Button className="rounded-[2rem] h-14 px-10 font-black text-lg shadow-xl shadow-primary/20">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-56">
      <div className="flex items-center gap-4 px-6">
         <button onClick={() => router.back()} className="p-3 bg-white rounded-2xl shadow-lg border border-slate-100 active:scale-95 transition-all">
            <ChevronLeft className="h-6 w-6 text-slate-900" />
         </button>
         <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Review Order</h1>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{cart.length} Wholesale items</p>
         </div>
      </div>

      <div className="space-y-4 px-6">
        <AnimatePresence>
          {cart.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 flex gap-6"
            >
              <div className="h-24 w-24 bg-slate-50/50 rounded-2xl overflow-hidden shrink-0 relative border border-slate-100">
                <Image src={item.imageUrl} alt={item.name} fill className="object-contain p-3" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="space-y-1">
                  <h3 className="text-base font-black text-slate-900 leading-tight line-clamp-1">{item.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-md">{item.packSize}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-black text-primary tracking-tighter">
                    ₹{item.wholesalePrice.toLocaleString()} 
                    <span className="text-[11px] text-slate-400 font-bold ml-1 tracking-normal">x {item.quantity} units</span>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all active:scale-90"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modern Order Summary Card */}
      <div className="px-6">
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <CreditCard className="h-3.5 w-3.5" /> Order Breakdown
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-bold tracking-tight">Merchandise Subtotal</span>
              <span className="font-black text-slate-900">₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-bold tracking-tight">GST Analysis (18%)</span>
              <span className="font-black text-slate-900">₹{gst.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm items-center">
              <span className="text-slate-500 font-bold tracking-tight">Wholesale Delivery</span>
              <span className="text-[10px] font-black bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full uppercase">Free</span>
            </div>
            <div className="h-px bg-slate-100 my-4" />
            <div className="flex justify-between items-center">
              <div>
                <span className="font-black text-slate-900 text-lg block leading-none mb-1">Total Payable</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Taxes Included</span>
              </div>
              <span className="font-black text-3xl text-primary tracking-tighter">₹{total.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="bg-orange-50/50 p-4 rounded-2xl flex items-center gap-3 border border-orange-100">
             <ShieldCheck className="h-5 w-5 text-orange-500" />
             <p className="text-[10px] font-bold text-orange-700 leading-tight">Wholesale Protection: All orders are verified before dispatch.</p>
          </div>
        </div>
      </div>

      {/* Fixed Checkout Bar - Glassmorphism Refined */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/70 backdrop-blur-3xl border-t border-white/50 z-[60] shadow-[0_-20px_50px_rgba(0,0,0,0.08)]">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
          <Button 
            variant="outline"
            onClick={generateSimplePDF}
            className="flex-1 h-16 rounded-3xl font-black text-base gap-3 border-slate-200 hover:bg-slate-50 transition-all active:scale-[0.98]"
          >
            <FileText className="h-5 w-5" /> Download Quote
          </Button>
          <Button 
            onClick={handlePlaceOrder}
            className="flex-1 h-16 rounded-3xl font-black text-base bg-primary hover:bg-primary/90 text-white gap-3 shadow-2xl shadow-primary/30 transition-all active:scale-[0.98]"
          >
            <MessageCircle className="h-5 w-5" /> Order on WhatsApp
          </Button>
        </div>
        {/* Safe area padding for iPhones */}
        <div className="h-6" />
      </div>
    </div>
  );
}