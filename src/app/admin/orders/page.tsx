"use client"

import { INITIAL_ORDERS } from "@/lib/data-mock";
import { 
  Search, 
  MessageCircle, 
  Download, 
  MoreHorizontal,
  Phone,
  Clock,
  CheckCircle2,
  Truck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";

export default function AdminOrdersPage() {
  const handleWhatsAppNotify = (orderId: string, phone: string) => {
    // Logic for WhatsApp Business API simulation
    console.log(`Sending WhatsApp notification to ${phone} for Order ${orderId}`);
    toast({
      title: "WhatsApp Sent",
      description: `Notification sent to retailer for ${orderId}`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline text-slate-900">Wholesale Orders</h1>
          <p className="text-slate-500 text-sm">Review incoming orders and update fulfillment status.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" /> Export Today
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Pending', count: 5, color: 'bg-yellow-500' },
          { label: 'Confirmed', count: 8, color: 'bg-primary' },
          { label: 'Dispatched', count: 3, color: 'bg-accent' },
          { label: 'Completed', count: 24, color: 'bg-slate-500' },
        ].map(status => (
          <div key={status.label} className="bg-white p-4 rounded-xl shadow-sm border flex items-center gap-4">
            <div className={`h-2 w-2 rounded-full ${status.color}`} />
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{status.label}</p>
              <p className="text-xl font-bold">{status.count}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between bg-slate-50/50">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 h-9 bg-white border-slate-200" placeholder="Search Order ID, Retailer..." />
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold">Order Details</TableHead>
              <TableHead className="font-bold">Retailer</TableHead>
              <TableHead className="font-bold">Amount</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="font-bold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {INITIAL_ORDERS.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary">{order.id}</span>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                      <Clock className="h-3 w-3" />
                      {format(new Date(order.createdAt), "MMM d, h:mm a")}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">{order.retailerName}</span>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                      <Phone className="h-3 w-3" />
                      {order.retailerPhone}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-bold">₹{order.totalAmount}</span>
                  <p className="text-[10px] text-slate-400">{order.items.length} items</p>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-primary text-primary text-[10px] h-6 font-bold uppercase px-3">
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-8 p-0 text-accent hover:text-accent hover:bg-accent/10 border-accent/20"
                      title="WhatsApp Notify"
                      onClick={() => handleWhatsAppNotify(order.id, order.retailerPhone)}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem className="gap-2 cursor-pointer">
                          <CheckCircle2 className="h-4 w-4 text-accent" /> Mark Confirmed
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 cursor-pointer">
                          <Truck className="h-4 w-4 text-primary" /> Mark Dispatched
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 cursor-pointer border-t mt-1">
                          View Order Details
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}