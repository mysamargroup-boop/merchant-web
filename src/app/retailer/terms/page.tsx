
"use client"

import { Gavel, CheckCircle2, AlertTriangle, Scale, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 pb-32">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20">
          <Scale className="h-4 w-4 text-indigo-500" />
          <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Merchant Agreement</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Terms of Service</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Agreement for BharatTrade B2B Network</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 sm:p-12 shadow-xl shadow-slate-200/40 dark:shadow-black/40 space-y-10">
        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <div className="size-8 rounded-xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">
              <Gavel className="h-4 w-4 text-orange-500" />
            </div>
            1. Portal Access
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            Access to this portal is restricted to authorized retailers with valid tokens. Account sharing is strictly prohibited. BharatTrade reserves the right to suspend any account found involved in fraudulent activities or GST discrepancies.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <div className="size-8 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </div>
            2. Ordering & Fulfillment
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            All orders placed are subject to stock availability at our central logistics hub in Sagar. Final confirmation will be shared via WhatsApp after warehouse verification. Minimum Order Quantities (MOQ) must be adhered to for wholesale pricing.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <div className="size-8 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
            </div>
            3. Pricing & Taxes
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            Wholesale prices are dynamic and may change based on market conditions. Listed prices exclude GST unless specified. Merchants must ensure their GSTIN is active to claim Input Tax Credit (ITC).
          </p>
        </section>

        <div className="pt-8 border-t dark:border-slate-800">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Note: BharatTrade is a B2B platform. We do not cater to direct consumer retail. All transactions are governed by the commercial laws of Sagar Jurisdiction, Madhya Pradesh.
            </p>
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
