"use client"

import { motion } from "framer-motion";
import { BookOpen, Lock, Plus, ArrowUpDown } from "lucide-react";

export default function CreditBookPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-2 sm:px-4 py-8 space-y-8">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-2xl text-white shadow-lg shadow-emerald-200">
          <BookOpen className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Credit Book</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Digital Khata System</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Mock Ledger */}
        <div className="opacity-30 pointer-events-none select-none space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-2">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Receivable</p>
              <p className="text-3xl font-black text-red-500">₹1,25,400</p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-2">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Payable</p>
              <p className="text-3xl font-black text-emerald-500">₹45,200</p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-2">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Net Balance</p>
              <p className="text-3xl font-black text-orange-600">₹80,200</p>
            </div>
          </div>

          {/* Mock Entries */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
              <p className="text-sm font-black text-slate-900 dark:text-white">Recent Transactions</p>
              <div className="flex gap-2">
                <button className="text-xs font-black text-orange-600 bg-orange-50 px-3 py-1.5 rounded-lg">
                  <Plus className="h-3 w-3 inline mr-1" /> Add Entry
                </button>
                <button className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg">
                  <ArrowUpDown className="h-3 w-3 inline mr-1" /> Sort
                </button>
              </div>
            </div>
            {[
              { name: "Rajesh Store", amount: "₹15,000", type: "credit", date: "15 Mar" },
              { name: "Sharma Traders", amount: "₹8,500", type: "debit", date: "14 Mar" },
              { name: "Gupta & Sons", amount: "₹22,000", type: "credit", date: "13 Mar" },
              { name: "New India Shop", amount: "₹12,300", type: "debit", date: "12 Mar" },
            ].map((entry, i) => (
              <div key={i} className="p-4 px-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between last:border-0">
                <div>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{entry.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{entry.date}</p>
                </div>
                <p className={`text-sm font-black ${entry.type === 'credit' ? 'text-red-500' : 'text-emerald-500'}`}>
                  {entry.type === 'credit' ? '+' : '-'}{entry.amount}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Coming Soon Card */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-[2.5rem] border-2 border-emerald-100 dark:border-emerald-500/30 shadow-2xl p-10 text-center space-y-4 max-w-md"
          >
            <div className="bg-emerald-50 dark:bg-emerald-500/10 p-5 rounded-3xl inline-block">
              <Lock className="h-10 w-10 text-emerald-500" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Coming Soon</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              Digital Khata system for tracking credits, payments, and outstanding balances with your retailers. Manage your business finances effortlessly.
            </p>
            <span className="inline-block text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-2 rounded-full uppercase tracking-widest border border-emerald-100 dark:border-emerald-500/20">
              Phase 3 Feature
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
