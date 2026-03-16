"use client"

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { QrCode, Download, Store, Phone, Globe, Copy, Check, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

export default function QRCodePage() {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const catalogUrl = typeof window !== "undefined" ? `${window.location.origin}/retailer/catalog` : "";

  useEffect(() => {
    // Generate QR code using a free API
    if (catalogUrl) {
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(catalogUrl)}&color=EC5B13&bgcolor=FFFFFF&margin=20`;
      setQrDataUrl(qrApiUrl);
    }
  }, [catalogUrl]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(catalogUrl);
    setCopied(true);
    toast({ title: "Link Copied!", description: "Catalog URL copied to clipboard." });
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(qrDataUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "BharatTrade_QR_Code.png";
      a.click();
      URL.revokeObjectURL(url);
      toast({ title: "QR Code Downloaded!" });
    } catch {
      toast({ title: "Download Failed", variant: "destructive" });
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-2 sm:px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-2xl text-white shadow-lg shadow-orange-200">
          <QrCode className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Catalog QR Code</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Share & Print for Your Business</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* QR Card — Printable */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          id="qr-print-area"
          className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/40 dark:shadow-none overflow-hidden print:shadow-none print:border print:rounded-xl"
        >
          {/* Card Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Store className="h-6 w-6 text-white" />
              <h2 className="text-2xl font-black text-white tracking-tight">WholesaleMart</h2>
            </div>
            <p className="text-white/80 text-xs font-bold uppercase tracking-[0.3em]">B2B Wholesale Catalog</p>
          </div>

          {/* QR Code */}
          <div className="p-10 flex flex-col items-center space-y-6">
            <div className="bg-white p-4 rounded-3xl shadow-inner border-2 border-orange-100">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="Catalog QR Code" className="w-56 h-56 sm:w-72 sm:h-72" />
              ) : (
                <div className="w-56 h-56 sm:w-72 sm:h-72 bg-slate-50 rounded-2xl animate-pulse" />
              )}
            </div>
            <div className="text-center space-y-2">
              <p className="text-lg font-black text-slate-900 dark:text-white">Scan to View Products</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium max-w-xs">
                Point your phone camera at this QR code to browse our complete product catalog
              </p>
            </div>

            {/* Contact Info */}
            <div className="flex items-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Phone className="h-4 w-4 text-orange-500" />
                <span className="text-xs font-bold">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Globe className="h-4 w-4 text-orange-500" />
                <span className="text-xs font-bold">bharattrade.in</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6 print:hidden"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 space-y-6 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">Share Your Catalog</h3>
            
            {/* Copy Link */}
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl">
              <input
                type="text"
                value={catalogUrl}
                readOnly
                className="flex-1 bg-transparent text-sm font-medium text-slate-600 dark:text-slate-300 outline-none truncate"
              />
              <Button
                onClick={handleCopyLink}
                size="sm"
                className="rounded-xl font-black text-xs gap-1.5 bg-orange-500 text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleDownload}
                variant="outline"
                className="h-14 rounded-2xl font-black text-sm gap-2 border-slate-200 dark:border-slate-700 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-200 dark:hover:border-orange-500/30 transition-all"
              >
                <Download className="h-5 w-5" /> Download QR
              </Button>
              <Button
                onClick={handlePrint}
                variant="outline"
                className="h-14 rounded-2xl font-black text-sm gap-2 border-slate-200 dark:border-slate-700 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-600 dark:hover:text-orange-400 hover:border-orange-200 dark:hover:border-orange-500/30 transition-all"
              >
                <Printer className="h-5 w-5" /> Print Card
              </Button>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 rounded-3xl p-6 space-y-4">
            <h4 className="text-sm font-black text-orange-800 dark:text-orange-300">💡 Pro Tips</h4>
            <ul className="space-y-2 text-xs text-orange-700 dark:text-orange-400 font-medium">
              <li>• Print this on your <strong>visiting cards</strong> for instant catalog access</li>
              <li>• Place at your <strong>shop counter</strong> so retailers can scan & order</li>
              <li>• Share via <strong>WhatsApp</strong> to save your retailers time</li>
              <li>• Works <strong>offline</strong> once the catalog is loaded (PWA)</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
