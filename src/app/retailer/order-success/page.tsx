"use client"

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Package, Calendar, MapPin, ArrowRight, FileText, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format } from "date-fns";
import { useStore } from "@/lib/store";

export default function OrderSuccessPage() {
  const [orderId, setOrderId] = useState("");
  const clearCart = useStore((state) => state.clearCart);

  useEffect(() => {
    // Simulate order ID generation and clear cart
    setOrderId(`ORD-${Math.floor(Math.random() * 90000) + 10000}`);
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-2xl mx-auto px-6 pt-12 pb-32 space-y-10">
      <div className="flex flex-col items-center text-center space-y-6">
        <motion.div 
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="bg-emerald-100 p-6 rounded-full shadow-2xl shadow-emerald-100"
        >
          <CheckCircle2 className="h-20 w-20 text-emerald-500" />
        </motion.div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Order Confirmed!</h1>
          <p className="text-slate-500 font-medium max-w-[300px] mx-auto leading-relaxed">Your wholesale order has been placed and sent to the manager for final verification.</p>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden"
      >
        <div className="p-8 space-y-8">
          <div className="flex items-center justify-between border-b border-slate-50 pb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Essential Info</h3>
            <span className="text-xs font-bold text-primary bg-orange-50 px-3 py-1 rounded-full uppercase tracking-widest">In Processing</span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <Package className="h-5 w-5 text-slate-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Order Identifier</p>
                <p className="text-lg font-bold text-slate-900 tracking-tight">#{orderId}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <Calendar className="h-5 w-5 text-slate-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Order Date</p>
                <p className="text-lg font-bold text-slate-900 tracking-tight">{format(new Date(), "dd MMM, yyyy • hh:mm a")}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <MapPin className="h-5 w-5 text-slate-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Dispatch Destination</p>
                <p className="text-lg font-bold text-slate-900 tracking-tight">Suresh Kirana Store, Mumbai</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50/50 p-6 rounded-3xl border border-orange-100 space-y-2">
            <p className="text-[11px] font-bold text-orange-800 leading-relaxed italic">
              "Please keep your payment reference ready. A proforma invoice will be shared on WhatsApp shortly for your final approval."
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Button 
              className="w-full h-16 rounded-[2rem] font-bold text-base bg-gradient-to-r from-orange-500 to-red-600 border-none text-white gap-3 shadow-2xl shadow-primary/30"
              onClick={() => window.print()}
            >
              <FileText className="h-5 w-5" /> Download PDF Receipt
            </Button>
            <Link href="/retailer/catalog">
              <Button 
                variant="outline"
                className="w-full h-16 rounded-[2rem] font-bold text-base gap-3 border-slate-200"
              >
                <ShoppingBag className="h-5 w-5" /> Back to Catalog
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
        BharatTrade Wholesale Pvt. Ltd.
      </p>
    </div>
  );
}