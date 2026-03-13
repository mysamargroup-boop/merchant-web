import { INITIAL_ORDERS } from "@/lib/data-mock";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, ChevronRight, Clock, MapPin } from "lucide-react";
import { format } from "date-fns";

export default function RetailerOrdersPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-full">
          <ShoppingBag className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-headline">Your Orders</h1>
          <p className="text-xs text-muted-foreground">Track your wholesale deliveries</p>
        </div>
      </div>

      <div className="space-y-4">
        {INITIAL_ORDERS.map((order) => (
          <Card key={order.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <CardContent className="p-0">
              <div className="bg-slate-50 p-4 flex items-center justify-between border-b">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Order ID</span>
                  <span className="font-bold text-primary">{order.id}</span>
                </div>
                <Badge className="bg-accent h-6 text-[10px] font-bold uppercase tracking-wide">
                  {order.status}
                </Badge>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Placed on {format(new Date(order.createdAt), "dd MMM yyyy")}</p>
                    <p className="text-[10px] text-slate-400">Time: {format(new Date(order.createdAt), "hh:mm a")}</p>
                  </div>
                </div>

                <div className="space-y-2 border-t pt-3 mt-3">
                   {order.items.slice(0, 2).map((item, idx) => (
                     <div key={idx} className="flex justify-between text-xs">
                       <span className="text-slate-600 font-medium">{item.quantity}x {item.name}</span>
                       <span className="font-bold">₹{item.total}</span>
                     </div>
                   ))}
                   {order.items.length > 2 && (
                     <p className="text-[10px] text-primary font-bold">+ {order.items.length - 2} more items</p>
                   )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Total Payable</span>
                    <span className="text-xl font-bold text-primary">₹{order.totalAmount}</span>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-xs font-bold group-hover:gap-2 transition-all">
                    View Details <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {INITIAL_ORDERS.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <div className="bg-slate-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto text-slate-300">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <p className="text-slate-500 font-medium">No orders found yet</p>
          <button className="text-primary font-bold hover:underline">Start Shopping</button>
        </div>
      )}
    </div>
  );
}