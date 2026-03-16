
'use client';

import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { format } from 'date-fns';

/**
 * Utility to generate a professional B2B Invoice PDF
 * Focused on alignment, premium typography, and structured B2B data.
 */
export const generateInvoicePDF = (order: any) => {
  const doc = new jsPDF();
  
  // Brand Color (Orange)
  const PRIMARY_COLOR = [236, 91, 19]; 
  const TEXT_DARK = [30, 41, 59];
  const TEXT_GRAY = [100, 116, 139];

  // 1. HEADER SECTION
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text('BharatTrade', 14, 22);
  
  doc.setFontSize(9);
  doc.setTextColor(TEXT_GRAY[0], TEXT_GRAY[1], TEXT_GRAY[2]);
  doc.setFont('helvetica', 'normal');
  doc.text('Wholesale Logistics Pvt. Ltd.', 14, 28);
  
  // Right Aligned Title
  doc.setFontSize(18);
  doc.setTextColor(TEXT_DARK[0], TEXT_DARK[1], TEXT_DARK[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('TAX INVOICE', 196, 22, { align: 'right' });
  
  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.line(14, 35, 196, 35);

  // 2. BUSINESS DETAILS (Two Column Layout)
  let currentY = 45;
  
  // Left: Seller
  doc.setFontSize(10);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('SOLD BY:', 14, currentY);
  
  doc.setTextColor(TEXT_DARK[0], TEXT_DARK[1], TEXT_DARK[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('BharatTrade Wholesale Hub', 14, currentY + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Logistics Park, Sector 4, Ind. Area', 14, currentY + 11);
  doc.text('Sagar, Madhya Pradesh - 470001', 14, currentY + 16);
  doc.setFont('helvetica', 'bold');
  doc.text('GSTIN: 23BTWH9922Z1', 14, currentY + 21);

  // Right: Buyer (Properly Aligned to prevent overlap)
  const rightX = 196;
  doc.setFontSize(10);
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('BILL TO (MERCHANT):', rightX, currentY, { align: 'right' });
  
  doc.setTextColor(TEXT_DARK[0], TEXT_DARK[1], TEXT_DARK[2]);
  doc.setFont('helvetica', 'bold');
  doc.text(order.retailerName || 'Rajesh Kumar', rightX, currentY + 6, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Registered Shop Address', rightX, currentY + 11, { align: 'right' });
  doc.text('Sagar, Madhya Pradesh, India', rightX, currentY + 16, { align: 'right' });
  doc.setFont('helvetica', 'bold');
  doc.text(`GSTIN: 23AAAAA0000A1Z5`, rightX, currentY + 21, { align: 'right' });
  doc.text(`Phone: ${order.retailerPhone || '+91 98765 43210'}`, rightX, currentY + 26, { align: 'right' });

  // 3. ORDER METADATA BOX
  currentY = 85;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(241, 245, 249);
  doc.roundedRect(14, currentY, 182, 22, 2, 2, 'FD');
  
  doc.setFontSize(8);
  doc.setTextColor(TEXT_GRAY[0], TEXT_GRAY[1], TEXT_GRAY[2]);
  doc.setFont('helvetica', 'bold');
  doc.text('ORDER IDENTIFICATION', 20, currentY + 8);
  doc.text('LOGGING TIMESTAMP', 120, currentY + 8);
  
  doc.setFontSize(11);
  doc.setTextColor(TEXT_DARK[0], TEXT_DARK[1], TEXT_DARK[2]);
  doc.text(order.id, 20, currentY + 15);
  doc.text(format(new Date(order.createdAt), "dd MMM yyyy, hh:mm a"), 120, currentY + 15);

  // 4. ITEMS TABLE
  const tableData = order.items.map((item: any) => [
    item.name,
    item.quantity.toString(),
    `INR ${item.price.toLocaleString()}`,
    `INR ${item.total.toLocaleString()}`
  ]);

  (doc as any).autoTable({
    startY: 115,
    head: [['Wholesale Product Description', 'Units', 'Unit Price', 'Net Amount']],
    body: tableData,
    headStyles: { 
      fillColor: PRIMARY_COLOR, 
      textColor: [255, 255, 255],
      fontSize: 10,
      fontStyle: 'bold',
      halign: 'left',
      cellPadding: 6
    },
    columnStyles: {
      1: { halign: 'center' },
      2: { halign: 'right' },
      3: { halign: 'right' }
    },
    bodyStyles: { 
      fontSize: 9,
      cellPadding: 5,
      textColor: TEXT_DARK
    },
    alternateRowStyles: { fillColor: [252, 252, 252] },
    margin: { left: 14, right: 14 },
  });

  // 5. SUMMARY & TOTALS
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(TEXT_GRAY[0], TEXT_GRAY[1], TEXT_GRAY[2]);
  doc.text('TRANSACTION SUMMARY:', 130, finalY);
  
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(TEXT_DARK[0], TEXT_DARK[1], TEXT_DARK[2]);
  
  const subtotal = order.totalAmount / 1.18;
  const gst = order.totalAmount - subtotal;

  doc.text('Wholesale Subtotal:', 130, finalY + 8);
  doc.text(`INR ${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 196, finalY + 8, { align: 'right' });
  
  doc.text('GST (18%):', 130, finalY + 15);
  doc.text(`INR ${gst.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 196, finalY + 15, { align: 'right' });
  
  doc.setDrawColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.setLineWidth(0.5);
  doc.line(130, finalY + 18, 196, finalY + 18);
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(PRIMARY_COLOR[0], PRIMARY_COLOR[1], PRIMARY_COLOR[2]);
  doc.text('Total Payable:', 130, finalY + 26);
  doc.text(`INR ${order.totalAmount.toLocaleString()}`, 196, finalY + 26, { align: 'right' });

  // 6. FOOTER
  const pageHeight = doc.internal.pageSize.height;
  doc.setFontSize(8);
  doc.setTextColor(TEXT_GRAY[0], TEXT_GRAY[1], TEXT_GRAY[2]);
  doc.setFont('helvetica', 'italic');
  doc.text('Digital verification pending. This is a computer-generated document.', 14, pageHeight - 20);
  doc.text('Logistics support: support@bharattrade.in', 14, pageHeight - 15);
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('THANK YOU FOR YOUR BUSINESS', 105, pageHeight - 10, { align: 'center' });

  // SAVE FILE
  doc.save(`BharatTrade_Invoice_${order.id}.pdf`);
};
