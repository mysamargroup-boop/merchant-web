"use client"

import { useStore, SavedOrder } from "@/lib/store";
import { motion } from "framer-motion";
import { Package, Clock, RotateCcw, ShoppingBag, ArrowRight, IndianRupee, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";
import Link from "next/link";

export default function OrderHistoryPage() {
  const orderHistory = useStore((state) => state.orderHistory);
  const reorderFromHistory = useStore((state) => state.reorderFromHistory);

  const handleReorder = (order: SavedOrder) => {
    reorderFromHistory(order.id);
    toast({
      title: "Cart Updated!",
      description: `${order.items.length} items from order #${order.id} added to cart.`,
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-2 sm:px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-2xl text-white shadow-lg shadow-orange-200">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Order History</h1>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">{orderHistory.length} Orders Saved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      {orderHistory.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-20 flex flex-col items-center justify-center text-center space-y-6"
        >
          <div className="bg-slate-50 dark:bg-slate-800 p-10 rounded-[3rem] shadow-inner">
            <ShoppingBag className="h-20 w-20 text-slate-200 dark:text-slate-700" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">No Orders Yet</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto">Place your first order via WhatsApp and it will appear here.</p>
          </div>
          <Link href="/retailer/catalog">
            <Button className="rounded-2xl h-12 px-8 font-black bg-orange-500 text-white border-none shadow-lg gap-2">
              Browse Catalog <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {orderHistory.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden hover:shadow-lg hover:border-orange-100 dark:hover:border-orange-500/30 transition-all"
            >
              {/* Order Header */}
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-50 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-50 dark:bg-orange-500/10 p-3 rounded-2xl text-orange-600 dark:text-orange-400">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-base font-black text-slate-900 dark:text-white">#{order.id}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                      {format(new Date(order.createdAt), "dd MMM yyyy, hh:mm a")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-full uppercase tracking-widest border border-emerald-100 dark:border-emerald-500/20">
                    Sent via WhatsApp
                  </span>
                  <Button
                    onClick={() => handleReorder(order)}
                    size="sm"
                    className="rounded-xl font-black text-xs bg-orange-500 hover:bg-orange-600 text-white gap-1.5 shadow-lg shadow-orange-200/50 dark:shadow-none"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reorder
                  </Button>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6 space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-800 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="size-8 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-xs font-black text-slate-400 dark:text-slate-500">
                        {item.quantity}x
                      </div>
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{item.name}</p>
                    </div>
                    <p className="text-sm font-black text-slate-900 dark:text-white">₹{(item.wholesalePrice * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Subtotal</p>
                    <p className="text-sm font-bold text-slate-600 dark:text-slate-300">₹{order.subtotal.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">GST</p>
                    <p className="text-sm font-bold text-slate-600 dark:text-slate-300">₹{order.gst.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Saved</p>
                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">₹{order.savings.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Total</p>
                  <p className="text-xl font-black text-orange-600 tracking-tighter">₹{order.total.toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
