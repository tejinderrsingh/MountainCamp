import React from "react";
import { X, Star, Calendar, ShieldCheck, Compass, Info, Flame, Wifi, User, Check, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Campervan, AddOnService, Review } from "../types";
import { ADDONS } from "../data/campervans";

interface DetailModalProps {
  van: Campervan;
  isOpen: boolean;
  onClose: () => void;
  onStartBooking: (bookingData: {
    campervanId: string;
    startDate: string;
    endDate: string;
    addOns: { id: string; quantity: number }[];
    insuranceSelected: string;
  }) => void;
  allReviews: Review[];
}

export default function DetailModal({
  van,
  isOpen,
  onClose,
  onStartBooking,
  allReviews
}: DetailModalProps) {
  const [activeTab, setActiveTab] = React.useState<"overview" | "specs" | "reviews" | "insurance">("overview");
  const [selectedImage, setSelectedImage] = React.useState<string>(van.images[0]);
  
  // Date Picker States
  const [startDate, setStartDate] = React.useState<string>("");
  const [endDate, setEndDate] = React.useState<string>("");
  const [insuranceChoice, setInsuranceChoice] = React.useState<string>(van.insuranceOptions[0]?.name || "Standard Adventure");
  
  // Selected Add-Ons states (dictionary of id -> quantity)
  const [selectedAddOns, setSelectedAddOns] = React.useState<Record<string, number>>({});

  React.useEffect(() => {
    setSelectedImage(van.images[0]);
    // Reset inputs
    setStartDate("");
    setEndDate("");
    setSelectedAddOns({});
    if (van.insuranceOptions[0]) {
      setInsuranceChoice(van.insuranceOptions[0].name);
    }
  }, [van]);

  if (!isOpen) return null;

  const vanReviews = allReviews.filter(rev => rev.campervanId === van.id);

  // Dynamic calculations helper
  const calculateDaysCount = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    if (diffTime <= 0) return 1;
    return Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)));
  };

  const daysCount = calculateDaysCount();

  const handleAddOnToggle = (addonId: string) => {
    setSelectedAddOns(prev => {
      const copy = { ...prev };
      if (copy[addonId]) {
        delete copy[addonId];
      } else {
        copy[addonId] = 1;
      }
      return copy;
    });
  };

  const getAddOnCost = (addon: AddOnService) => {
    const qty = selectedAddOns[addon.id] || 0;
    if (qty === 0) return 0;
    return addon.unit === "per_day" && daysCount > 0
      ? addon.price * daysCount * qty
      : addon.price * qty;
  };

  const selectedInsurancePrice = van.insuranceOptions.find(opt => opt.name === insuranceChoice)?.price || 0;
  const insuranceTotalCost = selectedInsurancePrice * (daysCount || 1);

  const baseTotalCost = van.pricePerDay * (daysCount || 1);
  const addonsTotalCost = ADDONS.reduce((sum, addon) => sum + getAddOnCost(addon), 0);
  const fullSubtotal = baseTotalCost + addonsTotalCost + (daysCount > 0 ? insuranceTotalCost : 0);
  const finalEstimate = daysCount > 0 ? fullSubtotal + (fullSubtotal * 0.1) : 0;

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      alert("Please select both a departure and return date.");
      return;
    }
    if (new Date(startDate) >= new Date(endDate)) {
      alert("Return date must be strictly after departure date.");
      return;
    }
    
    // Format add-ons
    const formattedAddOns = Object.entries(selectedAddOns).map(([id, qty]) => ({
      id,
      quantity: qty as number
    }));

    onStartBooking({
      campervanId: van.id,
      startDate,
      endDate,
      addOns: formattedAddOns,
      insuranceSelected: insuranceChoice
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/80 backdrop-blur-md overflow-y-auto" id="detail-modal-root">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative bg-emerald-950 border border-emerald-900 rounded-3xl w-full max-w-6xl shadow-2xl overflow-hidden flex flex-col md:flex-row my-8 max-h-[90vh]"
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-modal-btn"
          className="absolute top-4 right-4 z-10 p-2 bg-emerald-900/80 hover:bg-emerald-800 rounded-xl text-emerald-200 hover:text-white border border-emerald-800/60 shadow-lg transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Hand: Specifications & Images */}
        <div className="w-full md:w-3/5 p-6 md:p-8 overflow-y-auto border-r border-emerald-900/30 flex flex-col gap-6" id="modal-left-content">
          
          {/* Main Visual */}
          <div className="relative rounded-2xl overflow-hidden aspect-video bg-emerald-900/10 border border-emerald-900/50">
            <img src={selectedImage} alt={van.name} className="w-full h-full object-cover" />
          </div>

          {/* Thumbnails list */}
          <div className="flex gap-3 overflow-x-auto pb-1" id="thumbnails-tray">
            {van.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`h-16 w-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                  selectedImage === img ? "border-amber-500 scale-95" : "border-emerald-900/40 opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          {/* Tab buttons */}
          <div className="flex border-b border-emerald-900/40 gap-2" id="modal-tabs">
            {["overview", "specs", "reviews", "insurance"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-3 px-4 text-xs font-mono font-bold uppercase tracking-widest border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-amber-500 text-amber-400"
                    : "border-transparent text-emerald-300 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab contents */}
          <div className="text-emerald-100/90 text-sm leading-relaxed" id="modal-tab-body">
            {activeTab === "overview" && (
              <div className="space-y-4">
                <h2 className="font-sans font-bold text-2xl text-white tracking-tight">{van.name}</h2>
                <p className="text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">{van.tagline}</p>
                <p className="text-emerald-100/80">{van.description}</p>
                
                <div className="mt-6">
                  <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-3">Expedition Features Included</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {van.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-emerald-200">
                        <Check className="h-4 w-4 text-amber-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-3">Mechanical Rig Specifications</h4>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-emerald-900/20 border border-emerald-900/50 p-4 rounded-xl">
                    <div className="space-y-1">
                      <span className="text-emerald-400 block">ENGINE TYPE</span>
                      <span className="text-white font-bold">{van.specs.engine}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-emerald-400 block">TRANSMISSION</span>
                      <span className="text-white font-bold">{van.specs.transmission}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-emerald-400 block">FUEL SPECIFICATION</span>
                      <span className="text-white font-bold">{van.specs.fuelType}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-emerald-400 block">RIG DIMENSIONS</span>
                      <span className="text-white font-bold">{van.specs.dimensions}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-3">Cabin Amenities Matrix</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {Object.entries(van.amenities).map(([key, val]) => (
                      <div 
                        key={key} 
                        className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-mono ${
                          val 
                            ? "bg-emerald-900/30 border-emerald-800/80 text-emerald-200" 
                            : "bg-emerald-950 border-emerald-900/20 text-emerald-200/40"
                        }`}
                      >
                        <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                        {val ? <Check className="h-4.5 w-4.5 text-emerald-400" /> : <span className="text-[9px] opacity-40">N/A</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  <span className="text-lg font-mono font-bold text-white">{van.rating.toFixed(1)}</span>
                  <span className="text-emerald-400 font-mono text-xs">Based on {van.reviewCount} customer journeys</span>
                </div>

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1" id="reviews-scroll-list">
                  {vanReviews.length === 0 ? (
                    <p className="text-emerald-400/80 text-xs italic">No reviews logged for this model yet. Be the first to review!</p>
                  ) : (
                    vanReviews.map((rev) => (
                      <div key={rev.id} className="bg-emerald-900/20 border border-emerald-900/60 p-4 rounded-2xl space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img src={rev.avatar} alt="" className="h-8 w-8 rounded-full border border-amber-500 object-cover" />
                            <div>
                              <span className="block font-bold text-xs text-white">{rev.userName}</span>
                              <span className="block text-[9px] text-emerald-400 font-mono">{rev.date}</span>
                            </div>
                          </div>
                          <div className="flex text-amber-400">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-amber-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-emerald-200/90 leading-relaxed">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === "insurance" && (
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-2">Liability & Safety Plans</h4>
                <p className="text-emerald-200/80 text-xs leading-relaxed mb-4">All MountainCamp rentals are backed by legal baseline road safety coverage. Upgrade for 100% security down remote paths.</p>
                
                <div className="space-y-3">
                  {van.insuranceOptions.map((opt) => (
                    <div 
                      key={opt.name} 
                      className={`p-4 rounded-xl border transition-all cursor-pointer ${
                        insuranceChoice === opt.name 
                          ? "bg-amber-500/10 border-amber-500 text-white" 
                          : "bg-emerald-900/20 border-emerald-900/60 text-emerald-300 hover:bg-emerald-900/40"
                      }`}
                      onClick={() => setInsuranceChoice(opt.name)}
                    >
                      <div className="flex items-center justify-between font-mono font-bold text-sm">
                        <span>{opt.name}</span>
                        <span className="text-amber-400">+${opt.price}/day</span>
                      </div>
                      <p className="text-xs text-emerald-100/70 mt-1">{opt.coverage}</p>
                      <div className="mt-2 text-[10px] font-mono text-emerald-400">DEDUCTIBLE EXCESS: ${opt.deductible}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 p-3.5 bg-emerald-900/20 border border-emerald-800/40 rounded-xl flex items-start gap-2.5 text-xs text-emerald-300">
                  <AlertCircle className="h-4.5 w-4.5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white mb-0.5">Cancellation Policy</span>
                    <span>{van.cancellationPolicy}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Hand: Active Booking Engine Panel */}
        <form 
          onSubmit={handleBookSubmit} 
          className="w-full md:w-2/5 p-6 md:p-8 bg-emerald-900/25 border-t md:border-t-0 md:border-l border-emerald-900/50 flex flex-col justify-between overflow-y-auto max-h-full" 
          id="modal-booking-panel"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-emerald-900/40 pb-4">
              <span className="font-sans font-bold text-lg text-white">Excursion Planner</span>
              <div className="text-right">
                <span className="block text-[9px] font-mono text-emerald-400 tracking-widest uppercase">BASE RATE</span>
                <span className="text-xl font-mono font-bold text-white">${van.pricePerDay}</span>
                <span className="text-xs text-emerald-300 font-mono">/day</span>
              </div>
            </div>

            {/* Date Picker Form inputs */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">DEPARTURE</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-emerald-950 border border-emerald-800/60 rounded-xl px-2.5 py-2 text-xs text-emerald-100 font-medium focus:ring-1 focus:ring-amber-500 focus:outline-none"
                    id="modal-start-date"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">RETURN</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-emerald-950 border border-emerald-800/60 rounded-xl px-2.5 py-2 text-xs text-emerald-100 font-medium focus:ring-1 focus:ring-amber-500 focus:outline-none"
                    id="modal-end-date"
                  />
                </div>
              </div>
            </div>

            {/* Premium Add-Ons checkboxes */}
            <div className="space-y-3">
              <label className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">RENTAL ADD-ONS</label>
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1" id="addons-scroll-tray">
                {ADDONS.map((addon) => {
                  const active = !!selectedAddOns[addon.id];
                  return (
                    <div
                      key={addon.id}
                      onClick={() => handleAddOnToggle(addon.id)}
                      className={`flex items-start justify-between p-2 rounded-xl border text-left cursor-pointer transition-all ${
                        active 
                          ? "bg-amber-500/10 border-amber-500/70" 
                          : "bg-emerald-950/80 border-emerald-900/50 hover:bg-emerald-900/40"
                      }`}
                    >
                      <div className="flex items-start gap-2 max-w-[80%]">
                        <div className={`mt-0.5 p-1 rounded-md ${active ? "bg-amber-500/20 text-amber-400" : "bg-emerald-900/40 text-emerald-400"}`}>
                          <Check className="h-3 w-3" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white">{addon.name}</span>
                          <span className="block text-[10px] text-emerald-300/80 line-clamp-1">{addon.description}</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 font-mono font-bold text-[11px] text-amber-400 pl-2">
                        ${addon.price}
                        <span className="block text-[9px] text-emerald-400 font-normal">{addon.unit === "per_day" ? "/d" : "flat"}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Real-time Pricing details card */}
            {daysCount > 0 && (
              <div className="bg-emerald-950/60 border border-emerald-900 p-4 rounded-2xl space-y-2 text-xs font-mono">
                <h5 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest border-b border-emerald-900 pb-1.5 mb-2">Estimate Details</h5>
                <div className="flex justify-between">
                  <span>Base Rate ({daysCount} days):</span>
                  <span>${baseTotalCost}</span>
                </div>
                {addonsTotalCost > 0 && (
                  <div className="flex justify-between">
                    <span>Selected Add-Ons:</span>
                    <span>${addonsTotalCost}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{insuranceChoice} Ins:</span>
                  <span>${insuranceTotalCost}</span>
                </div>
                <div className="flex justify-between text-emerald-400 border-t border-emerald-900 pt-2 font-bold text-sm">
                  <span>Estimated Total:</span>
                  <span className="text-amber-400">${Math.round(finalEstimate)}</span>
                </div>
                <span className="block text-[9px] text-emerald-300/50 italic text-center pt-1 leading-tight">Includes standard 10% mountain park service taxes</span>
              </div>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-emerald-900/40 space-y-3">
            <button
              type="submit"
              id="confirm-dates-booking"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-sans font-bold py-3.5 rounded-xl shadow-lg shadow-orange-600/25 hover:shadow-orange-600/40 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Compass className="h-4.5 w-4.5" />
              Secure Checkout Rig
            </button>
            <p className="text-[10px] text-emerald-300/60 text-center">No immediate credit charge. Free cancel within flexible terms.</p>
          </div>

        </form>

      </motion.div>
    </div>
  );
}
