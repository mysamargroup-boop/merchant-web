"use client"

import { useState, useEffect } from "react";
import { INITIAL_ORDERS } from "@/lib/data-mock";
import { 
  Search, 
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

export default function AdminOrdersPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleWhatsAppNotify = (orderId: string, phone: string) => {
    console.log(`Sending WhatsApp notification to ${phone} for Order ${orderId}`);
    toast({
      title: "WhatsApp Sent",
      description: `Notification sent to retailer for ${orderId}`,
    });
  };

  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-headline text-slate-900">Wholesale Orders</h1>
            <p className="text-slate-500 text-sm">Review incoming orders and update fulfillment status.</p>
          </div>
        </div>
        <div className="py-20 text-center text-slate-400 font-bold">Loading dashboard...</div>
      </div>
    );
  }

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
                      className="h-8 w-8 p-0 text-[#25D366] hover:text-[#25D366] hover:bg-[#25D366]/10 border-[#25D366]/20"
                      title="WhatsApp Notify"
                      onClick={() => handleWhatsAppNotify(order.id, order.retailerPhone)}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => {}}>
                          <CheckCircle2 className="h-4 w-4 text-accent" /> Mark Confirmed
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 cursor-pointer" onClick={() => {}}>
                          <Truck className="h-4 w-4 text-primary" /> Mark Dispatched
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 cursor-pointer border-t mt-1" onClick={() => {}}>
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
