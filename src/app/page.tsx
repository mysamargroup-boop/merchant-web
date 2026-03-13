"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, Store, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();
  const { hasAccess, grantAccess } = useStore();
  const [token, setToken] = useState("");
  const [error, setError] = useState(false);
  
  const isDev = process.env.NODE_ENV === 'development';

  useEffect(() => {
    if (isDev || hasAccess) {
      router.push('/retailer/catalog');
    }
  }, [hasAccess, isDev, router]);

  if (isDev || hasAccess) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (grantAccess(token)) {
      router.push('/retailer/catalog');
    } else {
      setError(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f6f6] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-red-600" />
        
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="bg-orange-50 p-5 rounded-3xl text-orange-500 shadow-inner">
            <ShieldCheck className="h-12 w-12" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Wholesale Access</h1>
            <p className="text-slate-500 text-sm font-medium px-4">Authorized Retailer Portal. Please enter your secure access token.</p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-5">
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
              <Input
                type="password"
                placeholder="Enter Secure Token"
                value={token}
                onChange={(e) => {
                  setToken(e.target.value);
                  setError(false);
                }}
                className={`pl-12 h-14 rounded-2xl border-slate-200 focus:ring-orange-500 transition-all text-lg font-medium ${error ? 'border-red-500 bg-red-50' : 'bg-slate-50 hover:bg-slate-100'}`}
              />
            </div>
            
            {error && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="text-xs font-bold text-red-500"
              >
                Access Denied. Verification failed.
              </motion.p>
            )}

            <Button type="submit" className="w-full h-14 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90 text-white font-black text-lg shadow-xl shadow-orange-200 transition-transform active:scale-95 border-none">
              Verify & Enter Store
            </Button>
          </form>

          <div className="pt-4 space-y-4">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.3em]">
              BharatTrade B2B Network • v2.4
            </p>
            <p className="text-[10px] text-slate-300 italic">Try token: RETAIL2024</p>
          </div>
        </div>
      </motion.div>
    </main>
  );
}