
"use client"

import { RefreshCcw, ShieldAlert, FileSearch, HelpCircle, ChevronRight, Mail } from "lucide-react";
import Link from "next/link";

export default function ReturnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 pb-32">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20">
          <RefreshCcw className="h-4 w-4 text-red-500" />
          <span className="text-[10px] font-black text-red-600 dark:text-red-400 uppercase tracking-widest">Merchant Protection</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Returns & Refunds</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Wholesale Quality Assurance Policy</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-xl">
        <div className="p-8 sm:p-12 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="size-10 rounded-xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">
                <ShieldAlert className="h-5 w-5 text-orange-500" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Damage on Arrival</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                Merchants are requested to inspect the bulk delivery at the time of arrival. Any physical damage must be noted on the delivery receipt and informed to the logistics partner immediately.
              </p>
            </div>

            <div className="space-y-4">
              <div className="size-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                <FileSearch className="h-5 w-5 text-blue-500" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Expiry Claims</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                For FMCG products, BharatTrade ensures a minimum of 60% shelf-life. If any batch is found with less than the guaranteed life, it is eligible for a full replacement within 48 hours.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 space-y-6">
            <h4 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" /> How to raise a claim?
            </h4>
            <ol className="space-y-4">
              {[
                "Capture a photo of the damaged items or batch code.",
                "Share the Order ID and photo on our verified WhatsApp support.",
                "Our warehouse manager will verify and issue a Credit Note (CN).",
                "CN will be adjusted in your next wholesale order."
              ].map((step, i) => (
                <li key={i} className="flex gap-4 text-sm font-bold text-slate-600 dark:text-slate-400">
                  <span className="size-6 rounded-full bg-white dark:bg-slate-900 border flex items-center justify-center text-primary shrink-0">{i+1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t dark:border-slate-800">
            <div className="text-center sm:text-left">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Need instant help?</p>
              <p className="text-lg font-black text-slate-900 dark:text-white">+91 98765 43210</p>
            </div>
            <button className="h-14 px-8 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-sm uppercase tracking-widest flex items-center gap-2 hover:scale-[0.98] transition-all">
              <Mail className="h-4 w-4" /> Contact Support
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <Link href="/retailer/catalog" className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest hover:gap-3 transition-all">
          Back to Catalog <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
