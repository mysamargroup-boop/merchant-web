"use client"

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Store, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f8f6f6] flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <div className="bg-primary/10 p-6 rounded-full inline-block">
          <Store className="h-16 w-16 text-primary" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900">404 - Store Closed?</h1>
          <p className="text-slate-500 max-w-md mx-auto">Oops! The page you're looking for doesn't exist. It might have been moved or the inventory was sold out.</p>
        </div>
        <Link href="/retailer/catalog">
          <Button className="rounded-xl h-12 px-8 font-black gap-2 mt-4">
            <ArrowLeft className="h-4 w-4" /> Back to Catalog
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}