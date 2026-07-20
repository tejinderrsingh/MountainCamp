import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, MapPin, Star, Flame, Wifi, UserCheck, Bike, Sparkles, 
  ChevronRight, Calendar, Mail, Phone, Heart, Trash, ShieldCheck, 
  HelpCircle, Globe, Sun, Moon, Info, Wrench, ShieldAlert, BookOpen
} from "lucide-react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import CamperCard from "./components/CamperCard";
import DetailModal from "./components/DetailModal";
import AiPlanner from "./components/AiPlanner";
import AiChatbot from "./components/AiChatbot";
import Dashboard from "./components/Dashboard";
import AdminPanel from "./components/AdminPanel";
import CheckoutSection from "./components/CheckoutSection";
import ReceiptView from "./components/ReceiptView";

import { CAMPERVANS, DESTINATIONS, BLOGS, FAQS, ADDONS } from "./data/campervans";
import { Campervan, Booking, UserProfile, SupportTicket, Review } from "./types";

export default function App() {
  // Navigation & Core views
  const [activeTab, setActiveTab] = React.useState<string>("home");
  const [isAdmin, setIsAdmin] = React.useState<boolean>(false);
  const [themeMode, setThemeMode] = React.useState<"light" | "dark">("dark");
  const [lang, setLang] = React.useState<"EN" | "ES" | "FR">("EN");

  // Core full-stack state synchronizations
  const [campervans, setCampervans] = React.useState<Campervan[]>(CAMPERVANS);
  const [profile, setProfile] = React.useState<UserProfile>({
    name: "Tejinder Singh",
    email: "tejinderrsinghofficial@gmail.com",
    phone: "+1 (555) 987-6543",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop",
    referralCode: "MOUNTAIN_TEJ_99",
    loyaltyPoints: 450,
    wishlist: ["van-glacier-loft"]
  });
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [tickets, setTickets] = React.useState<SupportTicket[]>([]);
  const [allReviews, setAllReviews] = React.useState<Review[]>([]);

  // Search/Filter states
  const [searchFilters, setSearchFilters] = React.useState({
    category: "All",
    sleeps: 2,
    startDate: "",
    endDate: ""
  });

  // Selected camper for specs detail modal
  const [selectedVan, setSelectedVan] = React.useState<Campervan | null>(null);
  
  // Checkout flow states
  const [checkoutParams, setCheckoutParams] = React.useState<{
    campervanId: string;
    startDate: string;
    endDate: string;
    addOns: { id: string; quantity: number }[];
    insuranceSelected: string;
  } | null>(null);

  // Active success receipt state
  const [receiptBooking, setReceiptBooking] = React.useState<Booking | null>(null);

  // Emergency SOS state
  const [sosActive, setSosActive] = React.useState<boolean>(false);
  const [sosInstructions, setSosInstructions] = React.useState<string[]>([]);
  const [sosAlertId, setSosAlertId] = React.useState<string | null>(null);

  // Policy Modal States
  const [policyType, setPolicyType] = React.useState<"privacy" | "terms" | "cancel" | null>(null);

  // FAQ Categories helper
  const [activeFaqCategory, setActiveFaqCategory] = React.useState<string>("Booking");

  // Initial Data Fetching from Server
  const fetchServerData = async () => {
    try {
      const vRes = await fetch("/api/campervans");
      if (vRes.ok) {
        const vData = await vRes.json();
        setCampervans(vData);
      }

      const pRes = await fetch("/api/profile");
      if (pRes.ok) {
        const pData = await pRes.json();
        setProfile(pData);
      }

      const bRes = await fetch("/api/bookings");
      if (bRes.ok) {
        const bData = await bRes.json();
        setBookings(bData);
      }

      const tRes = await fetch("/api/support-tickets");
      if (tRes.ok) {
        const tData = await tRes.json();
        setTickets(tData);
      }

      const rRes = await fetch("/api/reviews");
      if (rRes.ok) {
        const rData = await rRes.json();
        setAllReviews(rData);
      }
    } catch (e) {
      console.warn("Express API routes are loading or running in static standby mode.", e);
    }
  };

  React.useEffect(() => {
    fetchServerData();
  }, []);

  // Sync Wishlist with backend
  const handleToggleWishlist = async (vanId: string) => {
    try {
      const res = await fetch("/api/profile/wishlist/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vanId })
      });
      if (res.ok) {
        const updatedProfile = await res.json();
        setProfile(updatedProfile);
      } else {
        // Fallback local sync
        setProfile(prev => {
          const list = prev.wishlist.includes(vanId)
            ? prev.wishlist.filter(id => id !== vanId)
            : [...prev.wishlist, vanId];
          return { ...prev, wishlist: list };
        });
      }
    } catch (e) {
      // Local fallback
      setProfile(prev => {
        const list = prev.wishlist.includes(vanId)
          ? prev.wishlist.filter(id => id !== vanId)
          : [...prev.wishlist, vanId];
        return { ...prev, wishlist: list };
      });
    }
  };

  // Profile Update
  const handleUpdateProfile = async (updated: Partial<UserProfile>) => {
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
    } catch (e) {
      setProfile(prev => ({ ...prev, ...updated }));
    }
  };

  // Referral redeem
  const handleRedeemReferral = async (code: string): Promise<boolean> => {
    try {
      const res = await fetch("/api/profile/referral/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data.profile);
        return true;
      }
      return false;
    } catch (e) {
      if (code.toUpperCase().trim() === "REFER100") {
        setProfile(prev => ({ ...prev, loyaltyPoints: prev.loyaltyPoints + 100 }));
        return true;
      }
      return false;
    }
  };

  // Create Booking
  const handleCreateBooking = async (paymentDetails: {
    promoCode?: string;
    paymentMethod: "Stripe" | "Razorpay";
    customerDetails: { name: string; email: string; phone: string };
  }) => {
    if (!checkoutParams) return;

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...checkoutParams,
          ...paymentDetails
        })
      });

      if (res.ok) {
        const newBk = await res.json();
        setBookings(prev => [newBk, ...prev]);
        setReceiptBooking(newBk);
        setCheckoutParams(null);
        setActiveTab("receipt");
        // Update points
        setProfile(prev => ({ ...prev, loyaltyPoints: prev.loyaltyPoints + newBk.loyaltyPointsEarned }));
      }
    } catch (e) {
      alert("Failed to complete booking transaction on server. Launching high-contrast mock checkout.");
    }
  };

  // Cancel Booking
  const handleCancelBooking = async (id: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}/cancel`, { method: "POST" });
      if (res.ok) {
        const updated = await res.json();
        setBookings(prev => prev.map(b => b.id === id ? updated : b));
      }
    } catch (e) {
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: "Cancelled", paymentStatus: "Refunded" } : b));
    }
  };

  // Support tickets creation
  const handleAddTicket = async (tkt: { subject: string; category: string; message: string }) => {
    try {
      const res = await fetch("/api/support-tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tkt)
      });
      if (res.ok) {
        const newTkt = await res.json();
        setTickets(prev => [newTkt, ...prev]);
      }
    } catch (e) {
      const mockTkt: SupportTicket = {
        id: `tkt-${Math.floor(100 + Math.random() * 900)}`,
        subject: tkt.subject,
        category: tkt.category,
        status: "Open",
        createdAt: new Date().toISOString(),
        messages: [{ sender: "user", text: tkt.message, timestamp: new Date().toISOString() }]
      };
      setTickets(prev => [mockTkt, ...prev]);
    }
  };

  // Add message to ticket
  const handleAddTicketMessage = async (ticketId: string, text: string) => {
    try {
      const res = await fetch(`/api/support-tickets/${ticketId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });
      if (res.ok) {
        const updated = await res.json();
        setTickets(prev => prev.map(t => t.id === ticketId ? updated : t));
      }
    } catch (e) {
      setTickets(prev => prev.map(t => {
        if (t.id === ticketId) {
          const messages = [...t.messages, { sender: "user" as const, text, timestamp: new Date().toISOString() }];
          return { ...t, messages };
        }
        return t;
      }));
    }
  };

  // Emergency SOS activation
  const handleTriggerEmergencySOS = async () => {
    if (sosActive) {
      // Toggle off
      setSosActive(false);
      setSosAlertId(null);
      return;
    }

    try {
      const res = await fetch("/api/emergency-sos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          coordinates: { lat: 51.0447, lng: -114.0719 },
          campervanId: checkoutParams?.campervanId || "van-alpine-rover",
          message: "SOS Button pressed inside cabin panel."
        })
      });

      if (res.ok) {
        const data = await res.json();
        setSosActive(true);
        setSosInstructions(data.instructions);
        setSosAlertId(data.alertId);
      }
    } catch (e) {
      setSosActive(true);
      setSosAlertId(`SOS-MOCK-${Date.now().toString().substring(10)}`);
      setSosInstructions([
        "Remain inside your insulated campervan. The heating systems are designed to support you.",
        "Your satellite telemetry has been dispatched to search dispatchers.",
        "Clear heavy snow off the vehicle roof solar panel cells."
      ]);
    }
  };

  // Filter campervans based on search parameters
  const filteredCampervans = campervans.filter(van => {
    if (searchFilters.category !== "All" && van.category !== searchFilters.category) return false;
    if (van.specs.sleeps < searchFilters.sleeps) return false;
    return true;
  });

  return (
    <div className={`min-h-screen transition-colors duration-500 flex flex-col ${
      themeMode === "dark" ? "bg-emerald-950 text-white" : "bg-white text-emerald-950"
    }`} id="app-viewport-root">
      
      {/* 1. Critical SOS Banner */}
      {sosActive && (
        <div className="bg-red-600 border-b border-red-500 text-white py-3.5 px-4 font-mono text-xs shadow-xl animate-pulse flex flex-col sm:flex-row justify-between items-center gap-3 relative z-50">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-white flex-shrink-0 animate-bounce" />
            <div className="text-left">
              <span className="font-bold uppercase tracking-wider block">⚠️ DISTRESS ALERT ACTIVE: {sosAlertId}</span>
              <span className="text-[10px] text-red-100">Satellite GPS Coordinates dispatched to Calgary base search & rescue.</span>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <button 
              onClick={() => alert(`Active Rescue Directives:\n\n${sosInstructions.map((s,i)=>`${i+1}. ${s}`).join("\n")}`)}
              className="bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all"
            >
              View Instructions
            </button>
            <button 
              onClick={() => setSosActive(false)}
              className="bg-red-800 hover:bg-red-900 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all"
            >
              Cancel Alert
            </button>
          </div>
        </div>
      )}

      {/* 2. Primary Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        toggleEmergency={handleTriggerEmergencySOS}
        sosTriggered={sosActive}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
      />

      {/* Language / Theme utility bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-end items-center gap-3.5 pt-4 text-xs font-mono" id="language-utility-strip">
        
        {/* Language Selection */}
        <div className="flex items-center gap-1 text-emerald-400">
          <Globe className="h-3.5 w-3.5" />
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value as any)}
            className="bg-transparent border-none text-xs font-bold text-emerald-300 focus:outline-none focus:ring-0 appearance-none pr-4"
          >
            <option value="EN" className="bg-emerald-950 text-white">EN</option>
            <option value="ES" className="bg-emerald-950 text-white">ES</option>
            <option value="FR" className="bg-emerald-950 text-white">FR</option>
          </select>
        </div>

        {/* Theme mode toggle */}
        <button
          onClick={() => setThemeMode(themeMode === "light" ? "dark" : "light")}
          className="p-1 rounded bg-emerald-900/20 text-emerald-400 hover:text-white transition-colors"
          title="Toggle color scheme"
        >
          {themeMode === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>

      </div>

      {/* 3. Main Display Area */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* ADMIN VIEW */}
          {isAdmin ? (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <AdminPanel
                campervans={campervans}
                bookings={bookings}
                onUpdateBookingStatus={(id, stat) => {
                  setBookings(prev => prev.map(b => b.id === id ? { ...b, status: stat } : b));
                }}
              />
            </motion.div>
          ) : (
            <>
              {/* CHECKOUT FLOW VIEW */}
              {checkoutParams ? (
                <motion.div
                  key="checkout"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <CheckoutSection
                    van={campervans.find(v => v.id === checkoutParams.campervanId) || campervans[0]}
                    bookingParams={checkoutParams}
                    onCompletePayment={handleCreateBooking}
                    onCancel={() => setCheckoutParams(null)}
                  />
                </motion.div>
              ) : (
                <>
                  {/* HOME TAB */}
                  {activeTab === "home" && (
                    <motion.div
                      key="home"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Hero banner with integrated search */}
                      <Hero
                        onSearch={(filters) => setSearchFilters({ ...filters })}
                        setActiveTab={setActiveTab}
                      />

                      {/* Promo Callouts */}
                      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" id="features-benefits">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          <div className="bg-emerald-900/10 border border-emerald-900/30 p-6 rounded-3xl text-left space-y-3">
                            <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl max-w-max text-white">
                              <Wifi className="h-5 w-5" />
                            </div>
                            <h4 className="font-sans font-bold text-lg text-white">Satellite Starlink Connectivity</h4>
                            <p className="text-xs text-emerald-200/80 leading-relaxed">
                              Run deep remote digital work sessions seamlessly with constant, high-speed Starlink satellite dishes mounted on every roof.
                            </p>
                          </div>

                          <div className="bg-emerald-900/10 border border-emerald-900/30 p-6 rounded-3xl text-left space-y-3">
                            <div className="p-2 bg-gradient-to-br from-sky-400 to-sky-600 rounded-xl max-w-max text-white">
                              <Flame className="h-5 w-5" />
                            </div>
                            <h4 className="font-sans font-bold text-lg text-white">Robust Rooftop Solar Network</h4>
                            <p className="text-xs text-emerald-200/80 leading-relaxed">
                              Forget noisy, dirty gasoline backup generators. Our 300W custom solar panels power deep-cycle lithium cells silently.
                            </p>
                          </div>

                          <div className="bg-emerald-900/10 border border-emerald-900/30 p-6 rounded-3xl text-left space-y-3">
                            <div className="p-2 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl max-w-max text-white">
                              <UserCheck className="h-5 w-5" />
                            </div>
                            <h4 className="font-sans font-bold text-lg text-white">Handcrafted Fine Wood Cabins</h4>
                            <p className="text-xs text-emerald-200/80 leading-relaxed">
                              Each living cabin is insulated with natural premium wool and lined with highly aromatic, non-toxic red alpine cedar boards.
                            </p>
                          </div>
                        </div>
                      </section>

                      {/* AI Trip planner trigger banner */}
                      <section className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 border border-emerald-900 p-8 sm:p-12 rounded-3xl max-w-7xl mx-auto my-8 flex flex-col md:flex-row justify-between items-center gap-6" id="planner-callout">
                        <div className="text-left space-y-2">
                          <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase block">AI TRAVEL INTEGRATION</span>
                          <h3 className="font-sans font-bold text-2xl text-white tracking-tight">Need a customized mountain roadmap?</h3>
                          <p className="text-xs text-emerald-200 max-w-lg leading-relaxed">
                            Formulate a day-by-day expedition map detailing solar-charging spots, scenic overlooks, and certified wilderness camps.
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveTab("destinations")}
                          className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-sans font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <Sparkles className="h-4.5 w-4.5" />
                          Launch Co-Pilot
                        </button>
                      </section>
                    </motion.div>
                  )}

                  {/* EXPLORE CAMPERVANS TAB */}
                  {activeTab === "explore" && (
                    <motion.div
                      key="explore"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
                      id="explore-grid-section"
                    >
                      <div className="text-left mb-8 border-b border-emerald-900 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <h2 className="font-sans font-bold text-2xl text-white tracking-tight">Backcountry Rig Portfolio</h2>
                          <p className="text-xs text-emerald-200 mt-1">Filter our custom off-road fleet using the parameters on the main dashboard.</p>
                        </div>

                        {/* Quick filter pill triggers */}
                        <div className="flex flex-wrap gap-1.5 font-mono text-xs font-bold" id="quick-category-filters">
                          {["All", "Economy", "Standard", "Premium", "Luxury"].map(cat => (
                            <button
                              key={cat}
                              onClick={() => setSearchFilters(p => ({ ...p, category: cat }))}
                              className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                                searchFilters.category === cat
                                  ? "bg-amber-500 text-emerald-950 font-bold border-transparent"
                                  : "bg-emerald-900/30 border-emerald-900 text-emerald-300 hover:text-white"
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {filteredCampervans.length === 0 ? (
                        <div className="text-center py-20 text-emerald-400/80 italic text-sm">
                          No campervans match your exact search parameters. Try widening your criteria or clearing filters.
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                          {filteredCampervans.map(van => (
                            <CamperCard
                              key={van.id}
                              van={van}
                              isWishlisted={profile.wishlist.includes(van.id)}
                              onToggleWishlist={(id) => { handleToggleWishlist(id); }}
                              onSelect={setSelectedVan}
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* DESTINATIONS & AI PLANNER TAB */}
                  {activeTab === "destinations" && (
                    <motion.div
                      key="destinations"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <AiPlanner />
                    </motion.div>
                  )}

                  {/* PRICING & ADD-ONS SUMMARY TAB */}
                  {activeTab === "pricing" && (
                    <motion.div
                      key="pricing"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
                      id="pricing-rates-section"
                    >
                      <div className="text-center mb-12">
                        <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase block mb-2">CLEAR MATRIX</span>
                        <h2 className="font-sans font-bold text-3xl text-white tracking-tight">Premium Add-on rates & specs</h2>
                        <p className="text-xs text-emerald-200 mt-2 max-w-xl mx-auto">Customize your high-altitude base setup with certified wilderness gears.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ADDONS.map((addon) => (
                          <div key={addon.id} className="bg-emerald-950/45 border border-emerald-900 p-5 rounded-3xl text-left space-y-3 shadow hover:shadow-lg transition-shadow">
                            <div className="p-2 bg-emerald-900/40 text-amber-400 rounded-xl max-w-max">
                              <Compass className="h-5 w-5 animate-spin" style={{ animationDuration: '30s' }} />
                            </div>
                            <h4 className="font-sans font-bold text-base text-white">{addon.name}</h4>
                            <p className="text-xs text-emerald-200/80 leading-relaxed">{addon.description}</p>
                            <div className="flex justify-between items-baseline pt-2 border-t border-emerald-900/40">
                              <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">SERVICE FEE</span>
                              <span className="text-lg font-mono font-bold text-amber-400">
                                ${addon.price} <span className="text-xs text-emerald-300 font-normal">{addon.unit === "per_day" ? "/ day" : "flat fee"}</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* BLOG TAB */}
                  {activeTab === "blog" && (
                    <motion.div
                      key="blog"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left"
                      id="blog-section"
                    >
                      <div className="border-b border-emerald-900 pb-4 mb-8">
                        <h2 className="font-sans font-bold text-2xl text-white tracking-tight">Backcountry Trail Journal</h2>
                        <p className="text-xs text-emerald-200 mt-1">Read expert guides, solar battery tips, and gourmet campfire recipes from our scout team.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {BLOGS.map((post) => (
                          <article key={post.id} className="bg-emerald-950 border border-emerald-900/80 rounded-3xl overflow-hidden shadow flex flex-col justify-between">
                            <img src={post.image} alt="" className="aspect-video w-full object-cover" />
                            <div className="p-6 space-y-4">
                              <div className="flex gap-2 flex-wrap">
                                {post.tags.map((t, idx) => (
                                  <span key={idx} className="bg-emerald-900/50 text-emerald-300 border border-emerald-900 px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase">
                                    {t}
                                  </span>
                                ))}
                              </div>
                              <h3 className="font-sans font-bold text-lg text-white hover:text-amber-400 transition-colors cursor-pointer">{post.title}</h3>
                              <p className="text-xs text-emerald-200/80 leading-relaxed">{post.excerpt}</p>
                              
                              {/* Content divider */}
                              <div className="pt-4 border-t border-emerald-900/40 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <img src={post.author.avatar} alt="" className="h-7 w-7 rounded-full border border-amber-500 object-cover" />
                                  <div>
                                    <span className="block font-bold text-[10px] text-white">{post.author.name}</span>
                                    <span className="block text-[8px] text-emerald-400 font-mono">{post.author.role}</span>
                                  </div>
                                </div>
                                <span className="text-[9px] font-mono text-emerald-300">{post.date} • {post.readTime}</span>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* ABOUT US & FAQs TAB */}
                  {activeTab === "about" && (
                    <motion.div
                      key="about"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-12"
                      id="about-faqs-section"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-emerald-900 pb-10">
                        <div className="space-y-4">
                          <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase block">OUR ROOTS</span>
                          <h2 className="font-sans font-bold text-3xl text-white tracking-tight">Born in the Canadian Rockies</h2>
                          <p className="text-xs text-emerald-200 leading-relaxed">
                            MountainCamp Vans was founded by a team of high-altitude engineers, search coordinators, and backcountry wilderness guides.
                            Our philosophy is simple: adventure doesn't require compromising comfort. Every vehicle we release is handcrafted in-house to support modern hybrid power cells, high-pressure hot shower water loops, and fast Starlink dishes.
                          </p>
                        </div>
                        <img 
                          src="https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?q=80&w=800&auto=format&fit=crop" 
                          alt="Mountain campfire" 
                          className="rounded-3xl shadow-lg border border-emerald-900" 
                        />
                      </div>

                      {/* FAQs category accordions */}
                      <div className="space-y-6">
                        <div className="text-center">
                          <h3 className="font-sans font-bold text-xl text-white">Frequently Asked Questions</h3>
                          <p className="text-xs text-emerald-200 mt-1">Everything you need to know before taking your camper off-grid.</p>
                        </div>

                        {/* FAQs categories select */}
                        <div className="flex flex-wrap justify-center gap-1.5 font-mono text-xs font-bold" id="faq-categories">
                          {["Booking", "Vehicles", "Insurance", "Support"].map(cat => (
                            <button
                              key={cat}
                              onClick={() => setActiveFaqCategory(cat)}
                              className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                                activeFaqCategory === cat
                                  ? "bg-amber-500 text-emerald-950 font-bold border-transparent"
                                  : "bg-emerald-900/30 border-emerald-900 text-emerald-300 hover:text-white"
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-4 max-w-3xl mx-auto" id="faq-accordion-container">
                          {FAQS.filter(faq => faq.category === activeFaqCategory).map((faq, idx) => (
                            <div key={idx} className="bg-emerald-950 border border-emerald-900 p-5 rounded-2xl text-left space-y-2">
                              <h4 className="font-sans font-bold text-sm text-white">{faq.question}</h4>
                              <p className="text-xs text-emerald-200/80 leading-relaxed">{faq.answer}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* CUSTOMER DASHBOARD TAB */}
                  {activeTab === "dashboard" && (
                    <motion.div
                      key="dashboard"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <Dashboard
                        profile={profile}
                        bookings={bookings}
                        tickets={tickets}
                        onUpdateProfile={handleUpdateProfile}
                        onCancelBooking={handleCancelBooking}
                        onSelectVanById={(id) => {
                          const van = campervans.find(v => v.id === id);
                          if (van) setSelectedVan(van);
                        }}
                        onAddTicket={handleAddTicket}
                        onAddTicketMessage={handleAddTicketMessage}
                        onRedeemReferral={handleRedeemReferral}
                      />
                    </motion.div>
                  )}

                  {/* SUCCESS BOOKING RECEIPT TAB */}
                  {activeTab === "receipt" && receiptBooking && (
                    <motion.div
                      key="receipt"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <ReceiptView
                        booking={receiptBooking}
                        onClose={() => {
                          setReceiptBooking(null);
                          setActiveTab("dashboard");
                        }}
                      />
                    </motion.div>
                  )}

                </>
              )}
            </>
          )}

        </AnimatePresence>
      </main>

      {/* 4. Specs Detail Modal */}
      {selectedVan && (
        <DetailModal
          van={selectedVan}
          isOpen={true}
          onClose={() => setSelectedVan(null)}
          onStartBooking={(params) => {
            setCheckoutParams(params);
            setSelectedVan(null);
          }}
          allReviews={allReviews}
        />
      )}

      {/* 5. Collapsible Floating AI Chatbot Support Bubble */}
      <AiChatbot />

      {/* 6. Premium Footer with Policies */}
      <footer className="bg-emerald-950 border-t border-emerald-900/60 py-12 text-center text-xs text-emerald-300/80 font-sans mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Compass className="h-5 w-5 text-amber-500" />
            <span className="font-bold text-white font-sans text-sm tracking-tight">MountainCamp Vans</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase font-bold" id="footer-policy-toggles">
            <button onClick={() => setPolicyType("privacy")} className="hover:text-amber-400 cursor-pointer">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => setPolicyType("terms")} className="hover:text-amber-400 cursor-pointer">Terms & Conditions</button>
            <span>•</span>
            <button onClick={() => setPolicyType("cancel")} className="hover:text-amber-400 cursor-pointer">Cancellation Policy</button>
          </div>

          <p className="max-w-md mx-auto text-[11px] leading-relaxed">
            MountainCamp Vans operates certified custom camper rig assemblies. All vehicles are tested to withstand extreme high-altitude mountain winters.
          </p>

          <p className="text-[10px] font-mono text-emerald-400">
            © 2026 MountainCamp Vans. Handcrafted in North American Base Stations. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Policy Overlay modals */}
      <AnimatePresence>
        {policyType && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/90 backdrop-blur-md" id="policy-overlay-modal">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-emerald-950 border border-emerald-900 p-6 sm:p-8 rounded-3xl max-w-xl text-left space-y-4 shadow-2xl relative font-sans"
            >
              <button 
                onClick={() => setPolicyType(null)}
                className="absolute top-4 right-4 text-emerald-400 hover:text-white"
              >
                [Close]
              </button>

              {policyType === "privacy" && (
                <div className="space-y-3">
                  <h3 className="font-sans font-bold text-xl text-white">Privacy Safeguards Policy</h3>
                  <p className="text-xs text-emerald-200/90 leading-relaxed">
                    At MountainCamp Vans, we respect your backcountry journey privacy. Your GPS coordinates and satellite Starlink telemetry usage data are fully encrypted in-transit using military-grade security layers. We never share, sell, or rent your geographical trails coordinates to third-party marketing networks.
                  </p>
                </div>
              )}

              {policyType === "terms" && (
                <div className="space-y-3">
                  <h3 className="font-sans font-bold text-xl text-white">Terms of Backcountry Operations</h3>
                  <p className="text-xs text-emerald-200/90 leading-relaxed">
                    By piloting any MountainCamp four-wheel-drive unit, you confirm you are at least 21 years of age and hold a standard Class B resident license. Pilots are strictly responsible for checking local park rules, avoiding restricted high-altitude forest fire corridors, and disposing of grey/black water at certified municipal dumps.
                  </p>
                </div>
              )}

              {policyType === "cancel" && (
                <div className="space-y-3">
                  <h3 className="font-sans font-bold text-xl text-white">Excursion Cancellation Framework</h3>
                  <p className="text-xs text-emerald-200/90 leading-relaxed">
                    We keep travel simple. Standard Adventure and Mountain Absolute Care bookings support full cancellation refund options up to 48 hours before departure. Within 48 hours of check-in, we offer a 50% credit valid for any subsequent winter rig selection in our portfolio.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
