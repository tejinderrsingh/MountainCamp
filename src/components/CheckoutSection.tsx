import React from "react";
import { CreditCard, Compass, ShieldCheck, Ticket, User, Mail, Phone, Info, Sparkles, Check, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Campervan, AddOnService } from "../types";
import { ADDONS } from "../data/campervans";

interface CheckoutSectionProps {
  van: Campervan;
  bookingParams: {
    startDate: string;
    endDate: string;
    addOns: { id: string; quantity: number }[];
    insuranceSelected: string;
  };
  onCompletePayment: (paymentDetails: {
    promoCode?: string;
    paymentMethod: "Stripe" | "Razorpay";
    customerDetails: { name: string; email: string; phone: string };
  }) => void;
  onCancel: () => void;
}

export default function CheckoutSection({
  van,
  bookingParams,
  onCompletePayment,
  onCancel
}: CheckoutSectionProps) {
  const [paymentMethod, setPaymentMethod] = React.useState<"Stripe" | "Razorpay">("Stripe");
  
  // Customer Details Form
  const [name, setName] = React.useState("Tejinder Singh");
  const [email, setEmail] = React.useState("tejinderrsinghofficial@gmail.com");
  const [phone, setPhone] = React.useState("+1 (555) 987-6543");
  
  // Card input mock states
  const [cardNumber, setCardNumber] = React.useState("");
  const [cardExpiry, setCardExpiry] = React.useState("");
  const [cardCvv, setCardCvv] = React.useState("");

  // Promo Code State
  const [promoInput, setPromoInput] = React.useState("");
  const [activePromo, setActivePromo] = React.useState<string | null>(null);
  const [promoDiscountVal, setPromoDiscountVal] = React.useState<number>(0);
  const [promoError, setPromoError] = React.useState<string | null>(null);

  // Loading animation State
  const [processing, setProcessing] = React.useState(false);

  // Calculate day-count
  const start = new Date(bookingParams.startDate);
  const end = new Date(bookingParams.endDate);
  const msPerDay = 1000 * 60 * 60 * 24;
  const totalDays = Math.max(1, Math.round((end.getTime() - start.getTime()) / msPerDay));

  const basePrice = van.pricePerDay * totalDays;

  // Add-Ons Price computation
  let addOnsPrice = 0;
  const activeAddOnsList = bookingParams.addOns.map(ao => {
    const originalAddOn = ADDONS.find(a => a.id === ao.id);
    if (originalAddOn) {
      const itemCost = originalAddOn.unit === "per_day"
        ? originalAddOn.price * totalDays * ao.quantity
        : originalAddOn.price * ao.quantity;
      addOnsPrice += itemCost;
      return { ...originalAddOn, totalCost: itemCost, quantity: ao.quantity };
    }
    return null;
  }).filter(Boolean);

  // Insurance pricing
  const insuranceOpt = van.insuranceOptions.find(opt => opt.name === bookingParams.insuranceSelected) || van.insuranceOptions[0];
  const insurancePrice = insuranceOpt.price * totalDays;

  // Subtotal & Final Estimates
  const initialSubtotal = basePrice + addOnsPrice + insurancePrice;
  const currentSubtotal = initialSubtotal - promoDiscountVal;
  const tax = Math.round(currentSubtotal * 0.1 * 10) / 10;
  const totalPrice = currentSubtotal + tax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    const codeUpper = promoInput.trim().toUpperCase();

    if (codeUpper === "EXPLORE50") {
      setActivePromo("EXPLORE50");
      setPromoDiscountVal(50);
    } else if (codeUpper === "MOUNTAIN20") {
      setActivePromo("MOUNTAIN20");
      setPromoDiscountVal(Math.round(basePrice * 0.2));
    } else {
      setPromoError("Promo code is invalid or expired.");
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert("Please provide complete guest details.");
      return;
    }
    if (paymentMethod === "Stripe" && (!cardNumber || !cardExpiry || !cardCvv)) {
      alert("Please enter payment details to finalize checkout.");
      return;
    }

    setProcessing(true);
    
    // Simulate API connection & transaction latency
    setTimeout(() => {
      onCompletePayment({
        promoCode: activePromo || undefined,
        paymentMethod,
        customerDetails: { name, email, phone }
      });
      setProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="checkout-root">
      
      {/* Back button */}
      <div className="text-left mb-6">
        <button 
          onClick={onCancel}
          className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
          id="back-to-explore-btn"
        >
          ← Return to specification specs
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left hand: Details Form & Billing */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Guest Form */}
          <div className="bg-emerald-950/45 border border-emerald-900/60 p-6 rounded-3xl space-y-4">
            <h3 className="font-sans font-bold text-lg text-white border-b border-emerald-900/40 pb-2 flex items-center gap-2">
              <User className="h-5 w-5 text-amber-500" />
              Primary Guest Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Contact Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  id="checkout-guest-name"
                />
              </div>

              <div className="space-y-1">
                <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  id="checkout-guest-email"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                  id="checkout-guest-phone"
                />
              </div>
            </div>
          </div>

          {/* Payment Method selector */}
          <div className="bg-emerald-950/45 border border-emerald-900/60 p-6 rounded-3xl space-y-4">
            <h3 className="font-sans font-bold text-lg text-white border-b border-emerald-900/40 pb-2 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-amber-500" />
              Secure Payment Gateway
            </h3>

            {/* Platform toggles */}
            <div className="grid grid-cols-2 gap-3" id="payment-gateway-toggles">
              {[
                { id: "Stripe", label: "Stripe Card Processing", desc: "Visa, Mastercard, AMEX" },
                { id: "Razorpay", label: "Razorpay Secure Gateway", desc: "UPI, Cards, Wallets" }
              ].map(gw => (
                <div
                  key={gw.id}
                  onClick={() => setPaymentMethod(gw.id as any)}
                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    paymentMethod === gw.id
                      ? "bg-amber-500/10 border-amber-500"
                      : "bg-emerald-950 border-emerald-900 hover:bg-emerald-900/35"
                  }`}
                >
                  <span className="block text-xs font-bold text-white">{gw.label}</span>
                  <span className="block text-[10px] text-emerald-400 mt-1 font-mono">{gw.desc}</span>
                </div>
              ))}
            </div>

            {/* Stripe Mock details */}
            <AnimatePresence mode="wait">
              {paymentMethod === "Stripe" ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 pt-2 text-xs font-sans"
                  id="stripe-details-form"
                >
                  <div className="space-y-1">
                    <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Credit Card Number</label>
                    <input
                      type="text"
                      required
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, ''))}
                      className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Expiry date</label>
                      <input
                        type="text"
                        required
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">CVV</label>
                      <input
                        type="password"
                        required
                        placeholder="***"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-4 bg-emerald-900/20 border border-emerald-900 rounded-xl text-xs text-emerald-200 space-y-1.5"
                  id="razorpay-notice"
                >
                  <p className="font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
                    Razorpay QR & UPI checkout active
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Click "Process Expedition payment" to trigger the Razorpay pop-up framing dynamic UPI codes and local Indian credit channels.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Right hand: Order Breakdown & checkout validation */}
        <div className="lg:col-span-5 space-y-6" id="checkout-sidebar-panel">
          
          <div className="bg-emerald-950 border border-emerald-900 rounded-3xl p-6 space-y-6 text-left">
            <h3 className="font-sans font-bold text-lg text-white border-b border-emerald-900/50 pb-3">Excursion Summary</h3>
            
            {/* Rig image & title */}
            <div className="flex gap-4 items-center">
              <img src={van.images[0]} alt="" className="h-16 w-24 rounded-xl object-cover border border-emerald-900 flex-shrink-0" />
              <div>
                <h4 className="font-sans font-bold text-base text-white">{van.name}</h4>
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">{van.category} CLASS</span>
              </div>
            </div>

            {/* Basic details list */}
            <div className="space-y-2.5 font-mono text-xs border-t border-b border-emerald-900/40 py-4 text-emerald-200">
              <div className="flex justify-between">
                <span>Departure:</span>
                <span className="text-white">{bookingParams.startDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Return:</span>
                <span className="text-white">{bookingParams.endDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="text-white font-bold">{totalDays} Days</span>
              </div>
              <div className="flex justify-between">
                <span>Safety Plan:</span>
                <span className="text-white truncate max-w-[180px]">{insuranceOpt.name}</span>
              </div>
            </div>

            {/* Active Add-Ons subtable */}
            {activeAddOnsList.length > 0 && (
              <div className="space-y-2 text-xs">
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold block">Selected Add-Ons</span>
                <div className="space-y-1.5 font-mono text-emerald-300">
                  {activeAddOnsList.map((ao: any) => (
                    <div key={ao.id} className="flex justify-between text-[11px]">
                      <span>{ao.name} (x{ao.quantity}):</span>
                      <span>${ao.totalCost}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Promo application box */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold block">Apply Voucher Coupon</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. EXPLORE50"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="flex-grow bg-emerald-950 border border-emerald-900 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-emerald-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-emerald-900 hover:bg-emerald-800 text-emerald-200 hover:text-white text-xs font-bold px-4 rounded-xl border border-emerald-800 cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {activePromo && (
                <p className="text-emerald-400 font-mono text-xs font-bold flex items-center gap-1">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Code '{activePromo}' Applied successfully! (-${promoDiscountVal})
                </p>
              )}
              {promoError && (
                <p className="text-red-400 font-mono text-xs">{promoError}</p>
              )}
            </form>

            {/* Complete Math Table */}
            <div className="bg-emerald-950 p-4 rounded-2xl space-y-2 font-mono text-xs text-emerald-200 border border-emerald-900/50">
              <div className="flex justify-between">
                <span>Base Excursion Rent:</span>
                <span>${basePrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Safety Insurance:</span>
                <span>${insurancePrice}</span>
              </div>
              {addOnsPrice > 0 && (
                <div className="flex justify-between">
                  <span>Add-On Services:</span>
                  <span>${addOnsPrice}</span>
                </div>
              )}
              {promoDiscountVal > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Campaign Discount:</span>
                  <span>-${promoDiscountVal}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Taxes & Parks Levy (10%):</span>
                <span>${tax}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-white border-t border-emerald-900 pt-2.5">
                <span>Grand Total Price:</span>
                <span className="text-amber-400">${Math.round(totalPrice)}</span>
              </div>
            </div>

            {/* Action Checkout button */}
            <button
              onClick={handleCheckoutSubmit}
              disabled={processing}
              id="submit-payment-btn"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-sans font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {processing ? <RefreshCw className="h-4.5 w-4.5 animate-spin" /> : <ShieldCheck className="h-4.5 w-4.5" />}
              {processing ? "Processing payment..." : "Process Expedition Payment"}
            </button>
            <span className="block text-[10px] text-emerald-400/60 text-center leading-tight">By processing, you agree to local park wild-camping guidelines and safety liability frameworks.</span>
          </div>

        </div>

      </div>
    </div>
  );
}
