"use client"

import { useStore } from "@/lib/store";
import { IndianRupee, Trash2, ShoppingBag, ArrowRight, MessageCircle, FileText, ChevronLeft } from "lucide-react";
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
    
    // Save order simulation (In real app, this goes to Firestore)
    toast({
      title: "Order Placed!",
      description: "Opening WhatsApp to confirm with the wholesaler.",
    });

    window.open(whatsappUrl, '_blank');
    clearCart();
  };

  const generateSimplePDF = () => {
    // In a real browser app, we use window.print() on a hidden iframe or specific element
    window.print();
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="bg-slate-100 p-8 rounded-full">
          <ShoppingBag className="h-16 w-16 text-slate-300" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-slate-900">Your Cart is Empty</h2>
          <p className="text-slate-500 font-medium">Add some wholesale items to get started.</p>
        </div>
        <Link href="/retailer/catalog">
          <Button className="rounded-xl h-12 px-8 font-black">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-40">
      <div className="flex items-center gap-4">
         <button onClick={() => router.back()} className="p-2 bg-white rounded-full shadow-sm border">
            <ChevronLeft className="h-5 w-5" />
         </button>
         <h1 className="text-2xl font-black text-slate-900">Review Cart</h1>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {cart.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4"
            >
              <div className="h-20 w-20 bg-slate-50 rounded-xl overflow-hidden shrink-0 relative">
                <Image src={item.imageUrl} alt={item.name} fill className="object-contain p-2" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-black text-slate-900 line-clamp-1">{item.name}</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{item.packSize}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm font-black text-primary">₹{item.wholesalePrice} <span className="text-[10px] text-slate-400">x {item.quantity} units</span></div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Price Summary */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Order Summary</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-medium">Subtotal</span>
            <span className="font-black">₹{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-medium">GST (18%)</span>
            <span className="font-black">₹{gst.toLocaleString()}</span>
          </div>
          <div className="h-px bg-slate-100 my-2" />
          <div className="flex justify-between text-lg">
            <span className="font-black text-slate-900">Total Payable</span>
            <span className="font-black text-primary">₹{total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Footer Section - Glassmorphism & Modern */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
          <Button 
            variant="outline"
            onClick={generateSimplePDF}
            className="flex-1 h-12 rounded-2xl font-black gap-2 border-slate-200"
          >
            <FileText className="h-4 w-4" /> Download Quote
          </Button>
          <Button 
            onClick={handlePlaceOrder}
            className="flex-1 h-12 rounded-2xl font-black bg-primary hover:bg-primary/90 text-white gap-2 shadow-lg shadow-primary/20"
          >
            <MessageCircle className="h-4 w-4" /> Place Order via WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
}