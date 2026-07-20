import React from "react";
import { Compass, CheckCircle2, Download, Printer, ArrowRight, ShieldCheck, Mail, Calendar, HelpCircle } from "lucide-react";
import { motion } from "motion/react";
import { Booking } from "../types";

interface ReceiptViewProps {
  booking: Booking;
  onClose: () => void;
}

export default function ReceiptView({ booking, onClose }: ReceiptViewProps) {
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="receipt-root">
      
      {/* Upper Success Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-emerald-900/30 border border-emerald-800/80 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl mb-8 text-left"
      >
        <div className="mx-auto p-3 bg-emerald-500/10 text-emerald-400 rounded-full max-w-max animate-bounce">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <div className="space-y-2 text-center">
          <h2 className="font-sans font-bold text-2xl sm:text-3xl text-white tracking-tight">Expedition Pack Locked!</h2>
          <p className="text-sm text-emerald-200 max-w-xl mx-auto">
            Your premium mountain rig has been secured. We've dispatched your digital entry packet, invoices, and park permits to <strong className="text-amber-400">{booking.customerDetails.email}</strong>.
          </p>
        </div>
      </motion.div>

      {/* Boarding Pass layout styled invoice card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-emerald-950 border border-emerald-900/80 rounded-3xl overflow-hidden shadow-2xl relative"
        id="printable-boarding-pass-invoice"
      >
        {/* Visual Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 px-6 py-5 border-b border-emerald-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-white">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg">
              <Compass className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-sans font-bold text-base tracking-tight block">MountainCamp Vans</span>
              <span className="text-[9px] font-mono tracking-widest text-amber-500 uppercase font-bold">CALGARY & VANCOUVER BASE</span>
            </div>
          </div>

          <div className="text-center sm:text-right font-mono">
            <span className="block text-[9px] text-emerald-400 uppercase tracking-wider">OFFICIAL INVOICE</span>
            <span className="font-bold text-sm text-white">{booking.invoiceNumber}</span>
          </div>
        </div>

        {/* Invoice Split layout */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Main Boarding metadata */}
          <div className="md:col-span-8 space-y-6 text-left">
            
            {/* Rig and categories details */}
            <div className="flex gap-4 items-center border-b border-emerald-900/40 pb-4">
              <img src={booking.campervanImage} alt="" className="h-16 w-24 rounded-xl object-cover border border-emerald-900 flex-shrink-0" />
              <div>
                <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold tracking-wider">ASSIGNED RIG</span>
                <h4 className="font-sans font-bold text-lg text-white">{booking.campervanName}</h4>
                <p className="text-xs text-emerald-300">Safety Policy Selected: {booking.insuranceSelected}</p>
              </div>
            </div>

            {/* Travel Segment blocks */}
            <div className="grid grid-cols-2 gap-4 font-mono text-xs border-b border-emerald-900/40 pb-4">
              <div className="space-y-1">
                <span className="text-emerald-400 uppercase text-[9px] font-bold block">PILOT GUEST</span>
                <span className="text-white font-sans font-bold text-sm block">{booking.customerDetails.name}</span>
                <span className="text-[10px] text-emerald-300">{booking.customerDetails.phone}</span>
              </div>

              <div className="space-y-1">
                <span className="text-emerald-400 uppercase text-[9px] font-bold block">PAYMENT MODE</span>
                <span className="text-white font-sans font-bold text-sm block">{booking.paymentMethod}</span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase">✓ PAID IN FULL</span>
              </div>
            </div>

            {/* Date timeline details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs items-center">
              <div className="space-y-0.5">
                <span className="text-emerald-400 uppercase text-[9px] font-bold block">DEPARTURE HUB</span>
                <span className="text-white font-sans font-bold text-sm block">{booking.startDate}</span>
                <span className="text-[10px] text-emerald-300">14:00 Check-in Calgary</span>
              </div>
              <div className="text-center text-emerald-400 font-bold flex items-center justify-center gap-1.5 py-2 sm:py-0">
                <span>----</span>
                <span className="px-2 py-0.5 bg-emerald-900 rounded-md text-[10px] text-amber-400 font-mono">{booking.totalDays} Days</span>
                <span>----</span>
              </div>
              <div className="space-y-0.5 sm:text-right">
                <span className="text-emerald-400 uppercase text-[9px] font-bold block">RETURN HUB</span>
                <span className="text-white font-sans font-bold text-sm block">{booking.endDate}</span>
                <span className="text-[10px] text-emerald-300">11:00 Check-out Calgary</span>
              </div>
            </div>

          </div>

          {/* QR Code and Pricing blocks */}
          <div className="md:col-span-4 bg-emerald-900/20 border border-emerald-900 p-5 rounded-2xl flex flex-col justify-between items-center text-center gap-6">
            
            {/* QR Code box */}
            <div className="space-y-2">
              <span className="block text-[9px] font-mono font-bold tracking-widest text-emerald-400 uppercase">DIGITAL PASS QR</span>
              <div className="p-2 bg-white rounded-xl shadow inline-block">
                <img 
                  src={booking.qrCodeUrl} 
                  alt="Booking QR Code" 
                  className="h-28 w-28" 
                />
              </div>
              <p className="text-[9px] text-emerald-300 italic leading-tight">Scan upon pick-up to unlock key safe and sync satellite tracking.</p>
            </div>

            {/* Total Paid details */}
            <div className="w-full pt-4 border-t border-emerald-900/50 font-mono">
              <span className="block text-[9px] text-emerald-400 uppercase">AMOUNT CHARGED</span>
              <span className="text-2xl font-bold text-amber-400">${booking.totalPrice}</span>
              <span className="block text-[9px] text-emerald-400 font-bold mt-1">✓ Transaction Success</span>
            </div>

          </div>

        </div>

        {/* Boarding pass decorative cutouts */}
        <div className="hidden md:block absolute bottom-24 -left-3 h-6 w-6 bg-emerald-950 border border-emerald-900 rounded-full" />
        <div className="hidden md:block absolute bottom-24 -right-3 h-6 w-6 bg-emerald-950 border border-emerald-900 rounded-full" />

      </motion.div>

      {/* Confirmation bottom action bar */}
      <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 text-xs font-sans">
        <button
          onClick={handlePrint}
          className="px-5 py-2.5 bg-emerald-900 hover:bg-emerald-800 border border-emerald-800 text-emerald-200 hover:text-white rounded-xl transition-all font-semibold flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
          id="print-invoice-btn"
        >
          <Printer className="h-4.5 w-4.5" />
          Print / Download Invoice PDF
        </button>

        <button
          onClick={onClose}
          className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white rounded-xl shadow font-bold transition-all flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
          id="finish-receipt-btn"
        >
          Go to Customer Dashboard
          <ArrowRight className="h-4.5 w-4.5" />
        </button>
      </div>

    </div>
  );
}
