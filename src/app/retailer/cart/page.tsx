"use client"

import { useStore } from "@/lib/store";
import { Trash2, ShoppingBag, FileText, ChevronLeft, CreditCard, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";
import { useRouter } from "next/navigation";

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
  const { cart, removeFromCart, clearCart } = useStore();
  
  const subtotal = cart.reduce((acc, item) => acc + (item.wholesalePrice * item.quantity), 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    const orderDetails = cart.map(item => `- ${item.name} (${item.quantity} units) @ ₹${item.wholesalePrice}`).join('\n');
    const message = `Hello Wholesale Mart!\n\nI want to place a new order:\n\n${orderDetails}\n\nSubtotal: ₹${subtotal.toLocaleString()}\nGST (18%): ₹${gst.toLocaleString()}\nTotal Amount: ₹${total.toLocaleString()}\n\n_Please provide a GST invoice for this order._\n\nPlease confirm my order.`;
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
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Your Cart is Empty</h2>
          <p className="text-slate-500 font-medium max-w-[240px] mx-auto">Looks like you haven't added any wholesale products yet.</p>
        </div>
        <Link href="/retailer/catalog">
          <Button className="rounded-[2rem] h-14 px-10 font-bold text-lg bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-xl shadow-primary/20 border-none">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-32">
      {/* Centered Header with Small Back Button */}
      <div className="px-6 pt-6">
        <div className="relative flex items-center justify-between h-10">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-1 text-slate-600 hover:text-primary transition-all active:scale-95 z-10"
          >
            <ChevronLeft className="h-3 w-3" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
          </button>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Review Order</h1>
          </div>
          <div className="w-12 z-10" />
        </div>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] text-center mt-2">{cart.length} Wholesale items</p>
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
                  <h3 className="text-base font-bold text-slate-900 leading-tight line-clamp-1 tracking-tight">{item.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">{item.packSize}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-primary tracking-tighter">
                    ₹{item.wholesalePrice.toLocaleString()} 
                    <span className="text-[11px] text-slate-400 font-medium ml-1 tracking-normal">x {item.quantity}</span>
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

      <div className="px-6">
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-6">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
            <CreditCard className="h-3.5 w-3.5" /> Order Breakdown
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-bold tracking-tight">Merchandise Subtotal</span>
              <span className="font-bold text-slate-900">₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500 font-bold tracking-tight">GST Analysis (18%)</span>
              <span className="font-bold text-slate-900">₹{gst.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm items-center">
              <span className="text-slate-500 font-bold tracking-tight">Wholesale Delivery</span>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full uppercase tracking-widest">Free</span>
            </div>
            <div className="h-px bg-slate-100 my-4" />
            <div className="flex justify-between items-center">
              <div>
                <span className="font-bold text-slate-900 text-lg block leading-none mb-1 tracking-tight">Total Payable</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Taxes Included</span>
              </div>
              <span className="font-bold text-3xl text-primary tracking-tighter">₹{total.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="bg-orange-50/50 p-4 rounded-2xl flex items-center gap-3 border border-orange-100">
             <ShieldCheck className="h-5 w-5 text-orange-500" />
             <p className="text-[10px] font-bold text-orange-700 leading-tight">Wholesale Protection: All orders are manually verified before dispatch.</p>
          </div>

          <div className="flex flex-col gap-4 mt-8">
            <Button 
              onClick={handlePlaceOrder}
              className="w-full h-16 rounded-[2rem] font-bold text-base bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90 text-white gap-3 shadow-2xl shadow-primary/30 transition-all active:scale-[0.98] border-none"
            >
              <WhatsAppIcon className="h-6 w-6" /> Confirm Order
            </Button>
            <Button 
              variant="outline"
              onClick={generateSimplePDF}
              className="w-full h-16 rounded-[2rem] font-bold text-base gap-3 border-slate-200 hover:bg-slate-50 transition-all active:scale-[0.98]"
            >
              <FileText className="h-5 w-5" /> Download Summary
            </Button>
          </div>
        </div>
      </div>
      <div className="h-24" />
    </div>
  );
}