"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, Store } from "lucide-react";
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-slate-100"
      >
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="bg-primary/10 p-4 rounded-2xl">
            <Store className="h-12 w-12 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Wholesale Mart</h1>
            <p className="text-slate-500 text-sm mt-2 font-medium">Please enter your access token to view the catalog</p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="password"
                placeholder="Enter Token (Try RETAIL2024)"
                value={token}
                onChange={(e) => {
                  setToken(e.target.value);
                  setError(false);
                }}
                className={`pl-10 h-12 rounded-xl border-slate-200 focus:ring-primary ${error ? 'border-red-500 bg-red-50' : ''}`}
              />
            </div>
            {error && <p className="text-xs font-bold text-red-500">Invalid access token</p>}
            <Button type="submit" className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg">
              Open Store
            </Button>
          </form>

          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            B2B WHOLESALE ACCESS ONLY
          </p>
        </div>
      </motion.div>
    </main>
  );
}