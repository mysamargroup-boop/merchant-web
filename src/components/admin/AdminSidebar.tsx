
"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Settings,
  LogOut,
  ChevronRight,
  Store,
  MessageSquare,
  BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard', category: 'Main Menu' },
  { name: 'Products', icon: Package, href: '/admin/products', category: 'Main Menu' },
  { name: 'Orders', icon: ShoppingCart, href: '/admin/orders', category: 'Main Menu' },
  { name: 'Customers', icon: Users, href: '/admin/retailers', category: 'Main Menu' },
  { name: 'Analytics', icon: BarChart3, href: '/admin/analytics', category: 'Reporting' },
  { name: 'Credit Book', icon: BookOpen, href: '/admin/credit-book', category: 'Reporting' },
  { name: 'Communications', icon: MessageSquare, href: '/admin/comms', category: 'Reporting' },
  { name: 'Settings', icon: Settings, href: '/admin/settings', category: 'System' },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const groupedItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof menuItems>);

  return (
    <aside className="w-64 bg-white dark:bg-slate-950 border-r min-h-screen flex flex-col sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <Store className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-black text-lg leading-tight text-primary">BharatTrade</h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">B2B Portal</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-6 mt-4">
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category} className="space-y-1">
            <p className="px-3 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{category}</p>
            {items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group",
                    isActive 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400 group-hover:text-primary")} />
                    <span className="font-bold text-sm">{item.name}</span>
                  </div>
                  {isActive && (
                    <motion.div layoutId="active-indicator">
                      <ChevronRight className="h-4 w-4" />
                    </motion.div>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t">
        <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 border border-primary/10 mb-4">
          <p className="text-xs font-black text-primary mb-1 tracking-tight">Plan: Premium</p>
          <p className="text-[10px] text-slate-500 font-medium mb-3">Next billing: Oct 12, 2024</p>
          <button className="w-full py-2 bg-primary/20 text-primary text-[10px] font-black rounded-lg hover:bg-primary/30 transition-colors uppercase tracking-widest">Upgrade</button>
        </div>
        <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors">
          <LogOut className="h-5 w-5" />
          <span className="font-bold text-sm">Logout</span>
        </Link>
      </div>
    </aside>
  );
}
