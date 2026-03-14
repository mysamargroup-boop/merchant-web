
"use client"

import { Truck, MapPin, Clock, ShieldCheck, ChevronRight, PackageCheck } from "lucide-react";
import Link from "next/link";

export default function ShippingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 pb-32">
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20">
          <Truck className="h-4 w-4 text-emerald-500" />
          <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Fulfillment Details</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Shipping Info</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">B2B Wholesale Logistics Network</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-lg space-y-4">
          <div className="size-12 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">
            <MapPin className="h-6 w-6 text-orange-500" />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white">Central Hub</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            All wholesale inventory is dispatched from our state-of-the-art Logistics Park in Sagar, Madhya Pradesh. We ensure temperature-controlled transit for dairy and frozen items.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-lg space-y-4">
          <div className="size-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
            <Clock className="h-6 w-6 text-blue-500" />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white">Delivery Timeline</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Orders placed before 2:00 PM are eligible for Next-Day Morning delivery within Sagar city limits. Outstation deliveries typically take 2-3 business days depending on the volume.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 dark:bg-white p-10 rounded-[3rem] text-white dark:text-slate-900 space-y-8 relative overflow-hidden">
        <PackageCheck className="absolute -right-10 -bottom-10 size-48 opacity-10 rotate-12" />
        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-black tracking-tight">Wholesale Delivery Promise</h2>
          <div className="grid gap-6">
            <div className="flex items-center gap-4">
              <ShieldCheck className="h-6 w-6 text-emerald-400" />
              <div>
                <p className="font-bold text-lg">Zero Transit Damage Guarantee</p>
                <p className="text-sm opacity-70">If any item arrives damaged, we offer instant credit notes.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck className="h-6 w-6 text-emerald-400" />
              <div>
                <p className="font-bold text-lg">Live Fleet Tracking</p>
                <p className="text-sm opacity-70">Get real-time updates on your registered WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <Link href="/retailer/catalog" className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest hover:gap-3 transition-all">
          Explore Inventory <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
