import { 
  TrendingUp, 
  Package, 
  ShoppingCart, 
  Users,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { INITIAL_ORDERS } from "@/lib/data-mock";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  const stats = [
    { title: "Today's Orders", value: "12", icon: ShoppingCart, change: "+15%", color: "text-primary", positive: true },
    { title: "Active Inventory", value: "84 Items", icon: Package, change: "-2%", iconColor: "text-accent", positive: false },
    { title: "Total Sales (Oct)", value: "₹4.2 Lakhs", icon: TrendingUp, change: "+8%", color: "text-accent", positive: true },
    { title: "Registered Retailers", value: "148", icon: Users, change: "+5", color: "text-primary", positive: true },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-headline text-slate-900">Merchant Dashboard</h1>
        <p className="text-slate-500 text-sm">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {stat.title}
              </CardTitle>
              <div className={cn("p-2 rounded-lg bg-slate-50 group-hover:bg-primary group-hover:text-white transition-colors")}>
                <stat.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center mt-1">
                {stat.positive ? <ArrowUpRight className="h-3 w-3 text-accent mr-1" /> : <ArrowDownRight className="h-3 w-3 text-destructive mr-1" />}
                <span className={cn("text-xs font-medium", stat.positive ? "text-accent" : "text-destructive")}>{stat.change}</span>
                <span className="text-[10px] text-slate-400 ml-1">vs last period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold font-headline">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {INITIAL_ORDERS.map(order => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border hover:border-primary transition-colors cursor-pointer">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-primary">{order.id}</span>
                    <span className="text-xs font-medium">{order.retailerName}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-bold text-sm">₹{order.totalAmount}</span>
                    <Badge variant="outline" className="text-[10px] uppercase h-5">{order.status}</Badge>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 text-xs font-bold text-primary hover:underline">View All Orders</button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold font-headline">Low Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-destructive/5 border-l-4 border-destructive">
                <div className="flex flex-col">
                  <span className="font-bold text-sm">Vadilal Vanilla (700ml)</span>
                  <span className="text-[10px] text-slate-500">Only 4 tubs remaining</span>
                </div>
                <button className="bg-destructive text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">Restock</button>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 border-l-4 border-yellow-500">
                <div className="flex flex-col">
                  <span className="font-bold text-sm">Amul Taaza Milk (1L)</span>
                  <span className="text-[10px] text-slate-500">Only 12 crates left (MOQ warning)</span>
                </div>
                <button className="bg-yellow-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">Update</button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}