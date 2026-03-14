
"use client"

import { useState, useEffect } from "react";
import { INITIAL_ORDERS } from "@/lib/data-mock";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ShoppingBag, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Package, 
  FileText, 
  CheckCircle2, 
  Truck,
  ArrowLeft,
  X
} from "lucide-react";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Order } from "@/lib/types";
import { generateInvoicePDF } from "@/lib/invoice-generator";

export default function RetailerOrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 pb-20">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2.5 rounded-2xl">
            <ShoppingBag className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Your Orders</h1>
            <p className="text-xs text-slate-500 font-medium">Track your wholesale deliveries and reorder</p>
          </div>
        </div>
        <div className="py-20 text-center text-slate-400 font-bold">Loading orders...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2.5 rounded-2xl">
          <ShoppingBag className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-black font-headline text-slate-900 dark:text-white tracking-tight">Your Orders</h1>
          <p className="text-xs text-slate-500 font-medium">Track your wholesale deliveries and reorder</p>
        </div>
      </div>

      <div className="space-y-4">
        {INITIAL_ORDERS.map((order) => (
          <Card 
            key={order.id} 
            className="overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group rounded-[2rem] bg-white dark:bg-slate-900"
            onClick={() => setSelectedOrder(order)}
          >
            <CardContent className="p-0">
              <div className="bg-slate-50/50 dark:bg-slate-800/50 p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order ID</span>
                  <span className="font-black text-primary tracking-tight">{order.id}</span>
                </div>
                <Badge className="bg-orange-500 hover:bg-orange-600 h-7 text-[10px] font-black uppercase tracking-widest px-4 rounded-full border-none shadow-lg shadow-orange-100">
                  {order.status}
                </Badge>
              </div>
              <div className="p-5 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 dark:text-white leading-tight">Placed on {format(new Date(order.createdAt), "dd MMM yyyy")}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Time: {format(new Date(order.createdAt), "hh:mm a")}</p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-50 dark:border-slate-800">
                   {order.items.slice(0, 2).map((item, idx) => (
                     <div key={idx} className="flex justify-between text-xs items-center">
                       <span className="text-slate-600 dark:text-slate-400 font-bold">{item.quantity}x {item.name}</span>
                       <span className="font-black text-slate-900 dark:text-white">₹{item.total.toLocaleString()}</span>
                     </div>
                   ))}
                   {order.items.length > 2 && (
                     <p className="text-[10px] text-primary font-black uppercase tracking-widest">+ {order.items.length - 2} more items</p>
                   )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total Payable</span>
                    <span className="text-2xl font-black text-orange-600 tracking-tighter">₹{order.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-xs font-black group-hover:gap-2 transition-all uppercase tracking-widest">
                    View Details <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {INITIAL_ORDERS.length === 0 && (
        <div className="text-center py-24 space-y-6">
          <div className="bg-slate-50 dark:bg-slate-800 h-24 w-24 rounded-[2.5rem] flex items-center justify-center mx-auto text-slate-200 dark:text-slate-700 shadow-inner">
            <ShoppingBag className="h-12 w-12" />
          </div>
          <div className="space-y-2">
            <p className="text-xl font-black text-slate-900 dark:text-white">No orders found yet</p>
            <p className="text-sm text-slate-500">Your wholesale journey starts here.</p>
          </div>
          <button className="h-12 px-8 rounded-2xl bg-orange-500 text-white font-black text-sm uppercase tracking-widest shadow-lg shadow-orange-100 transition-all active:scale-95">Start Shopping</button>
        </div>
      )}

      {/* ORDER DETAILS DIALOG */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-xl p-0 overflow-hidden border-none rounded-[2.5rem] shadow-2xl dark:bg-slate-900 [&>button]:hidden">
          <ScrollArea className="max-h-[90vh] no-scrollbar">
            {selectedOrder && (
              <div className="bg-white dark:bg-slate-900">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 px-10 sm:px-16 py-12 text-white relative">
                  <DialogClose className="absolute right-6 top-6 size-10 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center transition-all">
                    <X className="h-5 w-5 text-white" />
                  </DialogClose>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Wholesale Reference</p>
                    <DialogTitle className="text-4xl font-black tracking-tighter">{selectedOrder.id}</DialogTitle>
                  </div>
                  <Badge className="mt-4 bg-white/20 backdrop-blur-md text-white border-white/20 text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">
                    {selectedOrder.status}
                  </Badge>
                </div>

                <div className="px-10 sm:px-16 py-12 space-y-12">
                  {/* Metadata Grid */}
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Placed On</p>
                      <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
                        <Clock className="h-4 w-4 text-orange-500" />
                        <span className="text-sm">{format(new Date(selectedOrder.createdAt), "dd MMM, hh:mm a")}</span>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Merchant Destination</p>
                      <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
                        <MapPin className="h-4 w-4 text-orange-500" />
                        <span className="text-sm truncate">Sagar, MP</span>
                      </div>
                    </div>
                  </div>

                  {/* Items Table */}
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b dark:border-slate-800 pb-3 flex items-center gap-2">
                      <Package className="h-3 w-3 text-orange-500" /> Order Inventory
                    </h4>
                    <div className="space-y-6">
                      {selectedOrder.items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-1">
                          <div className="flex-1">
                            <p className="text-base font-black text-slate-900 dark:text-white leading-tight">{item.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1.5">{item.quantity} Units × ₹{item.price}</p>
                          </div>
                          <p className="text-lg font-black text-slate-900 dark:text-white tracking-tighter">₹{item.total.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[2rem] space-y-4 border border-slate-100 dark:border-slate-800 shadow-inner">
                    <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>Subtotal</span>
                      <span className="text-slate-900 dark:text-white">₹{(selectedOrder.totalAmount / 1.18).toFixed(0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>GST (18%)</span>
                      <span className="text-slate-900 dark:text-white">₹{(selectedOrder.totalAmount - (selectedOrder.totalAmount / 1.18)).toFixed(0).toLocaleString()}</span>
                    </div>
                    <div className="h-px bg-slate-200 dark:bg-slate-700" />
                    <div className="flex justify-between items-center pt-1">
                      <p className="text-lg font-black text-slate-900 dark:text-white tracking-tight uppercase">Total Payable</p>
                      <p className="text-3xl font-black text-orange-600 tracking-tighter">₹{selectedOrder.totalAmount.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-4">
                    <button 
                      className="w-full h-16 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-200 dark:shadow-black/20 transition-all active:scale-95 flex items-center justify-center gap-2" 
                      onClick={() => generateInvoicePDF(selectedOrder)}
                    >
                      <FileText className="h-4 w-4" /> Download Digital Invoice
                    </button>
                    <button onClick={() => setSelectedOrder(null)} className="w-full h-14 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 font-black text-sm uppercase tracking-widest transition-all hover:bg-slate-50 dark:hover:bg-slate-700">
                      Close Summary
                    </button>
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
