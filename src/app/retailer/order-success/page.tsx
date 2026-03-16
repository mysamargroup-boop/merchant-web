"use client"

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Package, Calendar, MapPin, FileText, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { useStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function OrderSuccessPage() {
  const [orderId, setOrderId] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const clearCart = useStore((state) => state.clearCart);

  useEffect(() => {
    setMounted(true);
    setOrderId(`ORD-${Math.floor(Math.random() * 90000) + 10000}`);
    clearCart();
  }, [clearCart]);

  const handleExportPDF = async () => {
    const element = document.getElementById("receipt-container");
    if (!element) return;
    
    setIsExporting(true);
    toast({ title: "Generating PDF Receipt..." });
    
    try {
      // Capture the element styling exactly as it looks (Montserrat font is global)
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      // Add slight top padding for breathing room in the PDF
      pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
      pdf.save(`WholesaleMart_Receipt_${orderId}.pdf`);
      
      toast({ title: "PDF downloaded successfully!" });
    } catch (error) {
      console.error("PDF generation failed:", error);
      toast({ title: "Error generating PDF", variant: "destructive" });
    } finally {
      setIsExporting(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="max-w-[1440px] mx-auto px-2 sm:px-4 pt-12 pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
          <motion.div 
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="bg-emerald-50 p-8 rounded-3xl shadow-2xl shadow-emerald-50 border-4 border-white"
          >
            <CheckCircle2 className="h-24 w-24 text-emerald-500" />
          </motion.div>
          
          <div className="space-y-4">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">Order Logged Successfully!</h1>
            <p className="text-slate-500 font-medium max-w-[350px] leading-relaxed">Your bulk order has been successfully transmitted. Our logistics team will contact you shortly via WhatsApp for final fulfillment.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <a href="/retailer/catalog" className="flex-1">
              <Button className="w-full h-14 rounded-2xl font-black text-base bg-gradient-to-r from-orange-500 to-red-600 border-none text-white gap-3 shadow-xl shadow-orange-100 transition-all active:scale-95">
                Back to Catalog <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <motion.div 
            id="receipt-container"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden w-full print:shadow-none print:border-none"
          >
            <div className="p-6 sm:p-10 space-y-10 font-body">
              <div className="flex items-center justify-between border-b border-slate-50 pb-8">
                <div className="space-y-1">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Merchant Reference</h3>
                  <p className="text-2xl font-black text-slate-900 tracking-tight">Order Details</p>
                </div>
                <span className="text-[10px] font-black text-orange-600 bg-orange-50 px-4 py-1.5 rounded-full uppercase tracking-widest border border-orange-100 shadow-sm">Verification Pending</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-center gap-5">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-400 shadow-inner">
                    <Package className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">Tracking Number</p>
                    <p className="text-xl font-black text-slate-900 tracking-tight">#{orderId}</p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-400 shadow-inner">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">Logging Timestamp</p>
                    <p className="text-xl font-black text-slate-900 tracking-tight">{format(new Date(), "dd MMM, hh:mm a")}</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 md:col-span-2">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-400 shadow-inner">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">Merchant Destination</p>
                    <p className="text-xl font-black text-slate-900 tracking-tight">Registered Shop Address, Sagar, Madhya Pradesh</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 space-y-3 relative overflow-hidden group print:bg-white">
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
                <p className="text-xs font-bold text-slate-600 leading-relaxed italic relative z-10">
                  "Important: Please keep your GSTIN documents and payment reference ready. A proforma invoice with final tax calculations will be shared on your registered WhatsApp shortly for final authorization."
                </p>
              </div>

              <div className="pt-4 print:hidden">
                <Button 
                  disabled={isExporting}
                  variant="outline"
                  className="w-full h-16 rounded-2xl font-black text-base gap-3 border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-all active:scale-[0.98] group"
                  onClick={handleExportPDF}
                >
                  <FileText className="h-6 w-6 text-slate-400 group-hover:text-orange-500" /> 
                  {isExporting ? "Generating PDF..." : "Export Digital Receipt (PDF)"}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-20 text-center space-y-4 print:hidden">
        <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.4em]">
          BharatTrade Wholesale Logistics Pvt. Ltd.
        </p>
      </div>
    </div>
  );
}
