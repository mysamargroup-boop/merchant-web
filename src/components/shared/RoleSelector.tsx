"use client"

import { Button } from "@/components/ui/button";
import { UserRole } from "@/lib/types";
import { useRouter } from "next/navigation";
import { ShoppingBag, ShieldCheck } from "lucide-react";

export function RoleSelector() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 p-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold font-headline text-primary">Welcome to ConnectRetail</h1>
        <p className="text-muted-foreground">Please select your portal to continue</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <Button 
          variant="outline" 
          size="lg" 
          className="h-40 flex flex-col gap-4 border-2 hover:border-primary transition-all rounded-xl"
          onClick={() => router.push('/retailer/catalog')}
        >
          <ShoppingBag className="w-12 h-12 text-primary" />
          <div className="text-left">
            <span className="block text-lg font-bold">Retailer Portal</span>
            <span className="text-xs font-normal text-muted-foreground">Order bulk products for your shop</span>
          </div>
        </Button>

        <Button 
          variant="outline" 
          size="lg" 
          className="h-40 flex flex-col gap-4 border-2 hover:border-accent transition-all rounded-xl"
          onClick={() => router.push('/admin/dashboard')}
        >
          <ShieldCheck className="w-12 h-12 text-accent" />
          <div className="text-left">
            <span className="block text-lg font-bold">Merchant Panel</span>
            <span className="text-xs font-normal text-muted-foreground">Manage inventory and wholesale orders</span>
          </div>
        </Button>
      </div>
    </div>
  );
}