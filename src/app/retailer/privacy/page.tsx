
"use client"

import { Shield, Lock, Eye, FileText, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 pb-32">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20">
          <Shield className="h-4 w-4 text-orange-500" />
          <span className="text-[10px] font-black text-orange-600 dark:text-orange-400 uppercase tracking-widest">Legal Hub</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Privacy Policy</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Last Updated: October 24, 2023</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 p-8 sm:p-12 shadow-xl shadow-slate-200/40 dark:shadow-black/40 space-y-10">
        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <div className="size-8 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
              <Eye className="h-4 w-4 text-blue-500" />
            </div>
            Information We Collect
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            At BharatTrade, we collect essential business data to facilitate wholesale logistics. This includes your shop name, contact person details, GSTIN, registered warehouse address, and transactional history. We also collect device-specific information to ensure account security and prevent unauthorized portal access.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <div className="size-8 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
              <Lock className="h-4 w-4 text-emerald-500" />
            </div>
            Data Security & Usage
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            Your data is used exclusively for order fulfillment, logistics coordination via WhatsApp, and providing bulk discount insights. We utilize industry-standard encryption to protect your transaction records. We never share your shop's internal order volumes with third-party competitors.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <div className="size-8 rounded-xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">
              <FileText className="h-4 w-4 text-orange-500" />
            </div>
            Merchant Rights
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            Every verified merchant has the right to access their transaction history, request data corrections, or close their wholesale account. For any privacy-related queries, you can reach out directly to our Super Admin team at support@bharattrade.in.
          </p>
        </section>

        <div className="pt-8 border-t dark:border-slate-800">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 italic">
              "By using BharatTrade Portal, you agree to our data handling practices as outlined in this policy. We ensure that your business confidentiality is maintained at every step of the logistics chain."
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
