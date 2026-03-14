
'use client';

import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { format } from 'date-fns';
import { Order, OrderItem } from './types';

/**
 * Utility to generate a professional B2B Invoice PDF
 */
export const generateInvoicePDF = (order: Order | { id: string, items: any[], totalAmount: number, createdAt: string, retailerName: string, retailerPhone: string, status: string }) => {
  const doc = new jsPDF();
  
  // Branding Colors
  const brandColor = [236, 91, 19]; // Brand Orange #ec5b13
  
  // Header
  doc.setFontSize(22);
  doc.setTextColor(brandColor[0], brandColor[1], brandColor[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('BharatTrade', 14, 22);
  
  doc.setFontSize(9);
  doc.setTextColor(100);
  doc.setFont('helvetica', 'normal');
  doc.text('Wholesale Logistics Pvt. Ltd.', 14, 28);
  
  doc.setFontSize(16);
  doc.setTextColor(0);
  doc.setFont('helvetica', 'bold');
  doc.text('TAX INVOICE / QUOTE', 140, 22);
  
  // Horizontal Line
  doc.setDrawColor(230);
  doc.line(14, 35, 196, 35);

  // Business Details (From & To)
  doc.setFontSize(10);
  doc.setTextColor(50);
  
  // Seller Info
  doc.setFont('helvetica', 'bold');
  doc.text('Sold By:', 14, 45);
  doc.setFont('helvetica', 'normal');
  doc.text('BharatTrade Wholesale Hub', 14, 50);
  doc.text('Logistics Park, Sector 4', 14, 55);
  doc.text('Sagar, Madhya Pradesh - 470001', 14, 60);
  doc.text('GSTIN: 23BTWH9922Z1', 14, 65);

  // Buyer Info
  doc.setFont('helvetica', 'bold');
  doc.text('Bill To (Merchant):', 120, 45);
  doc.setFont('helvetica', 'normal');
  doc.text(order.retailerName || 'Rajesh Kumar', 120, 50);
  doc.text('BharatTrade Wholesale Pvt Ltd', 120, 55);
  doc.text('Registered Shop Address, Sagar, MP', 120, 60);
  doc.text('GSTIN: 23AAAAA0000A1Z5', 120, 65);
  doc.text(`Phone: ${order.retailerPhone || '+91 98765 43210'}`, 120, 70);

  // Order Metadata
  doc.setFillColor(250, 250, 250);
  doc.rect(14, 80, 182, 30, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.text('Order Identification:', 20, 88);
  doc.setFont('helvetica', 'normal');
  doc.text(`Reference ID: ${order.id}`, 20, 95);
  doc.text(`Status: ${order.status}`, 20, 102);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Timestamp:', 120, 88);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${format(new Date(order.createdAt), "dd MMM yyyy")}`, 120, 95);
  doc.text(`Time: ${format(new Date(order.createdAt), "hh:mm a")}`, 120, 102);

  // Items Table
  const tableData = order.items.map((item: any) => [
    item.name,
    item.quantity.toString(),
    `INR ${item.price.toLocaleString()}`,
    `INR ${item.total.toLocaleString()}`
  ]);

  (doc as any).autoTable({
    startY: 120,
    head: [['Product Description', 'Qty', 'Unit Price (Wholesale)', 'Total Amount']],
    body: tableData,
    headStyles: { 
      fillColor: brandColor, 
      textColor: [255, 255, 255],
      fontSize: 10,
      fontStyle: 'bold'
    },
    bodyStyles: { 
      fontSize: 9,
      cellPadding: 5
    },
    alternateRowStyles: { fillColor: [252, 252, 252] },
    margin: { top: 120 },
  });

  // Totals Section
  const finalY = (doc as any).lastAutoTable.finalY + 15;
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Transaction Summary:', 130, finalY);
  
  doc.setFont('helvetica', 'normal');
  doc.text('Subtotal:', 130, finalY + 8);
  doc.text(`INR ${(order.totalAmount / 1.18).toFixed(2)}`, 170, finalY + 8, { align: 'right' });
  
  doc.text('GST Analysis (18%):', 130, finalY + 15);
  doc.text(`INR ${(order.totalAmount - (order.totalAmount / 1.18)).toFixed(2)}`, 170, finalY + 15, { align: 'right' });
  
  doc.setDrawColor(200);
  doc.line(130, finalY + 18, 196, finalY + 18);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(brandColor[0], brandColor[1], brandColor[2]);
  doc.text('Total Payable:', 130, finalY + 26);
  doc.text(`INR ${order.totalAmount.toLocaleString()}`, 170, finalY + 26, { align: 'right' });

  // Footer & Disclaimer
  doc.setFontSize(8);
  doc.setTextColor(150);
  doc.setFont('helvetica', 'italic');
  doc.text('Important Notes:', 14, 270);
  doc.text('1. This is a computer generated digital invoice and does not require a physical signature.', 14, 275);
  doc.text('2. Please maintain this copy for your tax filing and GST reconciliation.', 14, 280);
  doc.text('3. For any logistics concerns, contact support@bharattrade.in with your Reference ID.', 14, 285);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Powered by BharatTrade Wholesale Network', 105, 292, { align: 'center' });

  // Trigger Download
  doc.save(`BharatTrade_Invoice_${order.id}.pdf`);
};
