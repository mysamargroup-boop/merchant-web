"use client"

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, ShoppingBag, Lock } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-2 sm:px-4 py-8 space-y-8">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl text-white shadow-lg shadow-indigo-200">
          <BarChart3 className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Analytics Dashboard</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Business Intelligence</p>
        </div>
      </div>

      {/* Coming Soon Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Mock Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-50 p-2.5 rounded-xl"><TrendingUp className="h-5 w-5 text-emerald-500" /></div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Revenue</p>
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">₹4,52,000</p>
            <p className="text-xs text-emerald-500 font-bold">↑ 12% from last month</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2.5 rounded-xl"><ShoppingBag className="h-5 w-5 text-blue-500" /></div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Orders</p>
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">127</p>
            <p className="text-xs text-blue-500 font-bold">↑ 8 new this week</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 p-2.5 rounded-xl"><Users className="h-5 w-5 text-orange-500" /></div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Retailers</p>
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">34</p>
            <p className="text-xs text-orange-500 font-bold">↑ 5 new this month</p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 h-80 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <ShoppingBag className="h-5 w-5 text-orange-500" />
              <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Most Ordered Products</p>
            </div>
            <div className="space-y-4 flex-1 overflow-y-auto pr-2 no-scrollbar">
              {[
                { name: "Amul Taaza Homogenised Toned Milk (1L)", units: 1450, growth: "+12%" },
                { name: "Amul Pasteurised Butter (500g)", units: 890, growth: "+5%" },
                { name: "Amul Fresh Malai Paneer (200g)", units: 620, growth: "+22%" },
                { name: "Amul Cup Vanilla Royale", units: 410, growth: "+8%" },
              ].map((product, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-8 font-black text-slate-300 dark:text-slate-700 text-lg">#{i + 1}</div>
                  <div className="flex-1 min-w-0">
                     <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{product.name}</p>
                     <div className="flex items-center gap-3 mt-1">
                        <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                           <div className="bg-orange-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${Math.max(20, 100 - (i * 20))}%` }} />
                        </div>
                        <span className="text-[10px] font-black text-slate-500">{product.units} units</span>
                     </div>
                  </div>
                  <div className="text-[10px] font-black text-emerald-500 w-10 text-right">{product.growth}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 h-80 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <Users className="h-5 w-5 text-indigo-500" />
              <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Most Viewed Products</p>
            </div>
            <div className="space-y-4 flex-1 overflow-y-auto pr-2 no-scrollbar">
              {[
                { name: "Amul Pasteurised Butter (500g)", views: "4.2k", trend: "hot" },
                { name: "Amul Fresh Malai Paneer (200g)", views: "3.8k", trend: "up" },
                { name: "Amul Cup Vanilla Royale", views: "3.1k", trend: "up" },
                { name: "Amul Taaza Homogenised Toned Milk (1L)", views: "2.9k", trend: "stable" },
              ].map((product, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`size-8 rounded-full flex items-center justify-center font-black text-xs ${i === 0 ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-500'}`}>
                      {i + 1}
                    </div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate pr-4">{product.name}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-black text-slate-500">{product.views}</span>
                    <TrendingUp className={`h-4 w-4 ${product.trend === 'hot' ? 'text-red-500' : product.trend === 'up' ? 'text-emerald-500' : 'text-slate-400'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>


      </motion.div>
    </div>
  );
}
