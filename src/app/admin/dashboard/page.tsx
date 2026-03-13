
"use client"

import { 
  TrendingUp, 
  Package, 
  ShoppingCart, 
  Users,
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  Clock,
  AlertTriangle,
  BadgeAlert
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { INITIAL_ORDERS } from "@/lib/data-mock";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const stats = [
    { title: "Today's Sales", value: "₹4,52,890", icon: IndianRupee, change: "+12.5%", positive: true, subtext: "from yesterday" },
    { title: "Pending Orders", value: "42", icon: Clock, change: "12 high", positive: false, subtext: "priority", color: "text-orange-500" },
    { title: "Low Stock Alerts", value: "08", icon: BadgeAlert, change: "Required", positive: false, subtext: "Action soon", color: "text-red-600" },
    { title: "Active Retailers", value: "1,240", icon: Users, change: "+8.2%", positive: true, subtext: "this month" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Good morning, राजेश</h1>
        <p className="text-slate-500 text-sm">Here's what's happening with your wholesale distribution today.</p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat) => (
          <motion.div key={stat.title} variants={item}>
            <Card className="border-none shadow-sm overflow-hidden bg-white dark:bg-slate-900 hover:shadow-md transition-shadow group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500 font-black uppercase tracking-widest">{stat.title}</p>
                    <h3 className={cn("text-2xl font-black", stat.color)}>{stat.value}</h3>
                    <p className={cn("text-xs flex items-center gap-1 font-bold", stat.positive ? "text-emerald-500" : "text-slate-400")}>
                      {stat.positive && <TrendingUp className="h-3 w-3" />}
                      {stat.change} <span className="font-medium text-slate-400 lowercase">{stat.subtext}</span>
                    </p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm bg-white dark:bg-slate-900 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b px-6 py-4">
            <CardTitle className="text-lg font-black tracking-tight">Recent Orders</CardTitle>
            <button className="text-primary text-sm font-bold hover:underline">View All Orders</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3 text-[10px] font-black uppercase text-slate-500">Order ID</th>
                    <th className="px-6 py-3 text-[10px] font-black uppercase text-slate-500">Retailer</th>
                    <th className="px-6 py-3 text-[10px] font-black uppercase text-slate-500">Amount</th>
                    <th className="px-6 py-3 text-[10px] font-black uppercase text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {INITIAL_ORDERS.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50 transition-colors cursor-pointer group">
                      <td className="px-6 py-4 font-bold text-sm text-primary">{order.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black border uppercase">
                            {order.retailerName.substring(0, 2)}
                          </div>
                          <span className="text-sm font-bold text-slate-700">{order.retailerName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-black">₹{order.totalAmount}</td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className="text-[10px] font-black uppercase px-2 py-0.5 border-primary/20 text-primary">
                          {order.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-slate-900">
          <CardHeader className="border-b px-6 py-4">
            <CardTitle className="text-lg font-black tracking-tight">Top Products</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-4">
              {[
                { name: "Amul Gold Milk (1L)", units: 452, progress: 85, color: "bg-primary" },
                { name: "Haldiram's Bhujia (1kg)", units: 389, progress: 72, color: "bg-orange-400" },
                { name: "Vadilal Vanilla Tub", units: 310, progress: 58, color: "bg-blue-400" },
              ].map(item => (
                <div key={item.name} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700">{item.name}</span>
                    <span className="text-slate-500">{item.units} Units</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.progress}%` }}
                      transition={{ duration: 1 }}
                      className={cn("h-full rounded-full", item.color)} 
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                  <span className="text-slate-500 font-medium">Overall Growth</span>
                </div>
                <span className="font-black text-emerald-600">+22%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
