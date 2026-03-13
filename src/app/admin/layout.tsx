
"use client"

import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Bell, Search, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#f8f6f6] dark:bg-slate-950 font-display">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-white dark:bg-slate-900 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center max-w-md w-full">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input 
                className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary text-sm placeholder:text-slate-500" 
                placeholder="Search orders, products, or retailers..." 
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 size-2 bg-primary rounded-full border-2 border-white"></span>
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl">
                <Settings className="h-5 w-5" />
              </button>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-900 leading-none">Rajesh Kumar</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Super Admin</p>
              </div>
              <div className="size-9 rounded-full bg-primary/20 border-2 border-primary/20 flex items-center justify-center overflow-hidden">
                <span className="text-primary font-black text-xs">RK</span>
              </div>
            </div>
          </div>
        </header>
        <main className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
