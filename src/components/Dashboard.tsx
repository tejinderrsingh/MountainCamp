import React from "react";
import { User, Mail, Phone, Gift, Star, Award, Ticket, MessageSquare, Heart, RefreshCw, Calendar, Send, Copy, ClipboardCheck, ArrowUpRight, ShieldAlert, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile, Booking, SupportTicket, Campervan } from "../types";
import { CAMPERVANS } from "../data/campervans";

interface DashboardProps {
  profile: UserProfile;
  bookings: Booking[];
  tickets: SupportTicket[];
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onCancelBooking: (id: string) => void;
  onSelectVanById: (id: string) => void;
  onAddTicket: (ticket: { subject: string; category: string; message: string }) => void;
  onAddTicketMessage: (ticketId: string, message: string) => void;
  onRedeemReferral: (code: string) => Promise<boolean>;
}

export default function Dashboard({
  profile,
  bookings,
  tickets,
  onUpdateProfile,
  onCancelBooking,
  onSelectVanById,
  onAddTicket,
  onAddTicketMessage,
  onRedeemReferral
}: DashboardProps) {
  const [activeSubTab, setActiveSubTab] = React.useState<"trips" | "wishlist" | "referral" | "tickets" | "profile">("trips");
  
  // Profile Update Form States
  const [nameInput, setNameInput] = React.useState(profile.name);
  const [phoneInput, setPhoneInput] = React.useState(profile.phone);
  const [saveSuccess, setSaveSuccess] = React.useState(false);

  // Referral Inputs
  const [friendReferralInput, setFriendReferralInput] = React.useState("");
  const [referralFeedback, setReferralFeedback] = React.useState<{ text: string; error: boolean } | null>(null);
  const [isCopied, setIsCopied] = React.useState(false);

  // Support Ticket Form States
  const [newTicketSubject, setNewTicketSubject] = React.useState("");
  const [newTicketCategory, setNewTicketCategory] = React.useState("Booking");
  const [newTicketMessage, setNewTicketMessage] = React.useState("");
  const [ticketFeedback, setTicketFeedback] = React.useState(false);
  const [openTicketThreadId, setOpenTicketThreadId] = React.useState<string | null>(null);
  const [chatInputValue, setChatInputValue] = React.useState("");

  React.useEffect(() => {
    setNameInput(profile.name);
    setPhoneInput(profile.phone);
  }, [profile]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ name: nameInput, phone: phoneInput });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const copyReferralToClipboard = () => {
    navigator.clipboard.writeText(profile.referralCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleRedeemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendReferralInput.trim()) return;
    const success = await onRedeemReferral(friendReferralInput);
    if (success) {
      setReferralFeedback({ text: "100 Loyalty Points credited!", error: false });
      setFriendReferralInput("");
    } else {
      setReferralFeedback({ text: "Code invalid or expired.", error: true });
    }
  };

  const handleTicketCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSubject.trim() || !newTicketMessage.trim()) return;
    onAddTicket({
      subject: newTicketSubject,
      category: newTicketCategory,
      message: newTicketMessage
    });
    setNewTicketSubject("");
    setNewTicketMessage("");
    setTicketFeedback(true);
    setTimeout(() => setTicketFeedback(false), 4000);
  };

  const handleTicketMessageSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInputValue.trim() || !openTicketThreadId) return;
    onAddTicketMessage(openTicketThreadId, chatInputValue);
    setChatInputValue("");
  };

  const activeTicketObj = tickets.find(t => t.id === openTicketThreadId);

  // Filter wishlist vans
  const wishlistedVans = CAMPERVANS.filter(v => profile.wishlist.includes(v.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="customer-dashboard-root">
      
      {/* Upper Account Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 border border-emerald-900/60 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl" id="dashboard-banner">
        <div className="flex items-center gap-4 text-left">
          <img 
            src={profile.avatar} 
            alt={profile.name} 
            className="h-16 w-16 rounded-2xl border-2 border-amber-500 object-cover shadow" 
          />
          <div>
            <h2 className="font-sans font-bold text-2xl text-white tracking-tight">{profile.name}</h2>
            <p className="text-xs text-emerald-300 flex items-center gap-1 mt-1">
              <Mail className="h-3 w-3" />
              {profile.email}
            </p>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-2 gap-4 sm:flex items-center gap-x-8 text-white font-mono" id="dashboard-banner-stats">
          <div className="bg-emerald-950/55 p-3 px-5 rounded-2xl border border-emerald-800/40 text-center sm:text-left">
            <span className="block text-[10px] text-emerald-400 uppercase tracking-widest">Active Trips</span>
            <span className="text-xl font-bold text-white">
              {bookings.filter(b => b.status === "Confirmed").length}
            </span>
          </div>

          <div className="bg-emerald-950/55 p-3 px-5 rounded-2xl border border-emerald-800/40 text-center sm:text-left">
            <span className="block text-[10px] text-emerald-400 uppercase tracking-widest">Loyalty Points</span>
            <div className="flex items-center gap-1 justify-center sm:justify-start">
              <Award className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
              <span className="text-xl font-bold text-amber-300">{profile.loyaltyPoints}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Area with Subnavigation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
        
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 space-y-2 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0" id="dashboard-sidebar-menu">
          {[
            { id: "trips", label: "My Expeditions", icon: Calendar },
            { id: "wishlist", label: "Wishlist", icon: Heart },
            { id: "referral", label: "Referrals & Rewards", icon: Gift },
            { id: "tickets", label: "Help Tickets", icon: Ticket },
            { id: "profile", label: "Account Profile", icon: User }
          ].map((tab) => {
            const IconComp = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-sans font-medium text-left transition-all flex-shrink-0 cursor-pointer ${
                  activeSubTab === tab.id
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    : "text-emerald-200 hover:text-white hover:bg-emerald-900/30"
                }`}
              >
                <IconComp className="h-4.5 w-4.5 flex-shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dashboard Display Content Panel */}
        <div className="lg:col-span-9 bg-emerald-950/45 backdrop-blur-md border border-emerald-900/50 p-6 sm:p-8 rounded-3xl min-h-[400px]">
          
          <AnimatePresence mode="wait">
            
            {/* TRIP LIST */}
            {activeSubTab === "trips" && (
              <motion.div
                key="trips"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="dashboard-trips-section"
              >
                <div className="border-b border-emerald-900/50 pb-4 flex justify-between items-center">
                  <h3 className="font-sans font-bold text-xl text-white">Trips & Historical Logs</h3>
                  <span className="text-xs text-emerald-400 font-mono font-bold uppercase">{bookings.length} JOURNEYS RECORDED</span>
                </div>

                {bookings.length === 0 ? (
                  <div className="text-center py-12 text-emerald-400/80 italic text-sm">
                    No active bookings logged. Select a rig under "Explore Fleet" to launch your adventure.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((bk) => (
                      <div 
                        key={bk.id} 
                        className="bg-emerald-950 border border-emerald-900/80 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:border-emerald-800"
                        id={`dashboard-booking-row-${bk.id}`}
                      >
                        <div className="flex gap-4 items-center">
                          <img src={bk.campervanImage} alt="" className="h-14 w-20 rounded-xl object-cover border border-emerald-900 flex-shrink-0" />
                          <div className="text-left font-sans">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-base text-white">{bk.campervanName}</span>
                              <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                                bk.status === "Confirmed" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/35" :
                                bk.status === "Completed" ? "bg-sky-500/20 text-sky-400 border border-sky-500/35" : "bg-red-500/20 text-red-400 border border-red-500/35"
                              }`}>
                                {bk.status}
                              </span>
                            </div>
                            <p className="text-xs text-emerald-300 mt-1">
                              📅 {bk.startDate} to {bk.endDate} ({bk.totalDays} days)
                            </p>
                          </div>
                        </div>

                        <div className="text-left md:text-right font-mono text-xs text-emerald-200">
                          <span className="block text-[9px] text-emerald-400 uppercase">INVOICE PAID</span>
                          <span className="text-base font-bold text-white">${bk.totalPrice}</span>
                          <span className="block text-[9px] text-emerald-500 font-bold mt-0.5">+{bk.loyaltyPointsEarned} pts awarded</span>
                          
                          <div className="flex gap-2.5 mt-3 justify-start md:justify-end">
                            {/* QR Code trigger or cancel */}
                            {bk.status === "Confirmed" && (
                              <button
                                onClick={() => onCancelBooking(bk.id)}
                                className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-600 hover:text-white rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer"
                              >
                                Cancel Trip
                              </button>
                            )}

                            {/* Show QR code button inside table */}
                            <a 
                              href={bk.qrCodeUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 bg-emerald-900 border border-emerald-800 text-emerald-200 hover:text-white hover:bg-emerald-800 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1 cursor-pointer"
                            >
                              QR Code
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* WISHLIST SECTION */}
            {activeSubTab === "wishlist" && (
              <motion.div
                key="wishlist"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="dashboard-wishlist-section"
              >
                <div className="border-b border-emerald-900/50 pb-4">
                  <h3 className="font-sans font-bold text-xl text-white">Saved Campervans</h3>
                </div>

                {wishlistedVans.length === 0 ? (
                  <p className="text-emerald-400/80 text-xs italic">Your wishlist is currently empty. Toggle the heart icons on camper spec cards to populate.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlistedVans.map(van => (
                      <div 
                        key={van.id} 
                        className="bg-emerald-950 border border-emerald-900 p-4 rounded-2xl flex items-center gap-4 text-left hover:border-emerald-800 transition-all cursor-pointer"
                        onClick={() => onSelectVanById(van.id)}
                      >
                        <img src={van.images[0]} alt="" className="h-14 w-20 rounded-xl object-cover flex-shrink-0" />
                        <div>
                          <h4 className="font-sans font-bold text-sm text-white">{van.name}</h4>
                          <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider">{van.category} • ${van.pricePerDay}/d</span>
                          <span className="block text-emerald-300 text-[10px] mt-1 hover:underline">Click to book specs</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* REFERRAL SYSTEM */}
            {activeSubTab === "referral" && (
              <motion.div
                key="referral"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="dashboard-referral-section"
              >
                <div className="border-b border-emerald-900/50 pb-4">
                  <h3 className="font-sans font-bold text-xl text-white">Referrals & Loyalty Program</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  
                  {/* Share My Code Card */}
                  <div className="bg-emerald-950/80 border border-emerald-900 p-5 rounded-2xl space-y-4 text-left">
                    <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl max-w-max">
                      <Gift className="h-6 w-6" />
                    </div>
                    <h4 className="font-sans font-bold text-base text-white">Invite Friends, Earn Points</h4>
                    <p className="text-xs text-emerald-200/90 leading-relaxed">
                      Share your custom referral code with other mountain travelers. When they complete their first reservation, you both claim <strong>150 Loyalty Points</strong> instantly!
                    </p>

                    <div className="flex gap-2 bg-emerald-900/30 border border-emerald-900 p-3 rounded-xl justify-between items-center font-mono">
                      <span className="text-amber-300 font-bold tracking-wider text-sm">{profile.referralCode}</span>
                      <button 
                        onClick={copyReferralToClipboard}
                        className="p-2 hover:bg-emerald-800 rounded-lg text-emerald-200 transition-colors cursor-pointer"
                        title="Copy code"
                      >
                        {isCopied ? <ClipboardCheck className="h-4.5 w-4.5 text-emerald-400" /> : <Copy className="h-4.5 w-4.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Input Friends Code Card */}
                  <div className="bg-emerald-950/80 border border-emerald-900 p-5 rounded-2xl space-y-4 text-left">
                    <div className="p-3 bg-sky-500/10 text-sky-400 rounded-xl max-w-max">
                      <Award className="h-6 w-6" />
                    </div>
                    <h4 className="font-sans font-bold text-base text-white">Redeem Friends Invite</h4>
                    <p className="text-xs text-emerald-200/90 leading-relaxed">
                      Were you invited to MountainCamp? Enter code <strong>REFER100</strong> to claim an immediate 100 bonus loyalty points to your wallet!
                    </p>

                    <form onSubmit={handleRedeemSubmit} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="ENTER CODE (e.g. REFER100)"
                        value={friendReferralInput}
                        onChange={(e) => setFriendReferralInput(e.target.value)}
                        className="flex-grow bg-emerald-900/20 border border-emerald-900 rounded-xl px-3 py-2 text-xs font-mono font-bold text-white uppercase focus:outline-none"
                      />
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 rounded-xl text-xs font-bold text-white cursor-pointer"
                      >
                        Claim
                      </button>
                    </form>

                    {referralFeedback && (
                      <p className={`text-xs font-mono font-semibold ${referralFeedback.error ? "text-red-400" : "text-emerald-400"}`}>
                        {referralFeedback.text}
                      </p>
                    )}
                  </div>

                </div>
              </motion.div>
            )}

            {/* SUPPORT TICKETS WORKSPACE */}
            {activeSubTab === "tickets" && (
              <motion.div
                key="tickets"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="dashboard-tickets-section"
              >
                <div className="border-b border-emerald-900/50 pb-4 flex justify-between items-center">
                  <h3 className="font-sans font-bold text-xl text-white">Emergency Support Tickets</h3>
                  <span className="text-xs text-emerald-400 font-mono font-bold uppercase">{tickets.length} TICKETS</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  
                  {/* Create Ticket */}
                  <div className="bg-emerald-950 border border-emerald-900/80 p-5 rounded-2xl space-y-4 text-left">
                    <h4 className="font-sans font-bold text-sm text-white">Create New Roadside Ticket</h4>
                    <form onSubmit={handleTicketCreate} className="space-y-3.5 text-xs">
                      
                      <div className="space-y-1">
                        <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Subject</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Slide out fridge door alignment lock"
                          value={newTicketSubject}
                          onChange={(e) => setNewTicketSubject(e.target.value)}
                          className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-2.5 text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Topic category</label>
                        <select
                          value={newTicketCategory}
                          onChange={(e) => setNewTicketCategory(e.target.value)}
                          className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-2.5 text-emerald-100 focus:outline-none"
                        >
                          <option value="Booking">Booking & Insurance Adjustments</option>
                          <option value="Technical Support">Rig Technical Support</option>
                          <option value="Roadside Help">Emergency Roadside Help</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Describe issue</label>
                        <textarea
                          required
                          rows={3}
                          placeholder="Provide details about coordinates, panel alerts, or vehicle condition..."
                          value={newTicketMessage}
                          onChange={(e) => setNewTicketMessage(e.target.value)}
                          className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-2.5 text-white focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl font-bold uppercase transition-all"
                      >
                        Submit Ticket
                      </button>

                    </form>
                    {ticketFeedback && (
                      <p className="text-xs text-emerald-400 font-mono text-center">Ticket registered successfully! Support is checking coordinates.</p>
                    )}
                  </div>

                  {/* List Tickets & Messages thread */}
                  <div className="space-y-4">
                    <h4 className="font-sans font-bold text-sm text-white text-left">Your Ticket Threads</h4>
                    
                    <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                      {tickets.map(t => (
                        <div 
                          key={t.id}
                          onClick={() => setOpenTicketThreadId(openTicketThreadId === t.id ? null : t.id)}
                          className={`p-4 border rounded-2xl text-left cursor-pointer transition-all ${
                            openTicketThreadId === t.id
                              ? "bg-amber-500/10 border-amber-500"
                              : "bg-emerald-950/80 border-emerald-900/60 hover:bg-emerald-900/40"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-[9px] text-emerald-400 font-bold">{t.id} • {t.category}</span>
                            <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${
                              t.status === "Open" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse" : "bg-slate-500/20 text-slate-400"
                            }`}>
                              {t.status}
                            </span>
                          </div>
                          <h5 className="font-bold text-xs text-white mt-1.5 line-clamp-1">{t.subject}</h5>
                          <span className="text-[10px] text-emerald-300 block mt-1 hover:underline">
                            {openTicketThreadId === t.id ? "Close messages" : "View conversation thread..."}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Conversational messaging inside a ticket */}
                    {openTicketThreadId && activeTicketObj && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-emerald-950 border border-emerald-900 rounded-2xl p-4 space-y-3 text-left text-xs"
                      >
                        <div className="border-b border-emerald-900 pb-2 mb-2 font-mono font-bold text-[10px] text-emerald-400 flex justify-between">
                          <span>THREAD WORKSPACE: {activeTicketObj.id}</span>
                          <span onClick={() => setOpenTicketThreadId(null)} className="hover:text-white cursor-pointer">[Close]</span>
                        </div>

                        <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                          {activeTicketObj.messages.map((m, idx) => {
                            const isUser = m.sender === "user";
                            return (
                              <div key={idx} className={`space-y-0.5 ${!isUser ? "text-left" : "text-right"}`}>
                                <span className="block text-[8px] font-mono text-emerald-400">
                                  {isUser ? "Tejinder" : "Scout Dispatch"}
                                </span>
                                <p className={`inline-block p-2 rounded-xl leading-relaxed max-w-[85%] ${
                                  isUser 
                                    ? "bg-amber-500 text-emerald-950 font-medium" 
                                    : "bg-emerald-900/30 border border-emerald-900 text-emerald-100"
                                }`}>
                                  {m.text}
                                </p>
                              </div>
                            );
                          })}
                        </div>

                        <form onSubmit={handleTicketMessageSend} className="flex gap-1.5 pt-2 border-t border-emerald-900/40">
                          <input
                            type="text"
                            required
                            placeholder="Type update message..."
                            value={chatInputValue}
                            onChange={(e) => setChatInputValue(e.target.value)}
                            className="flex-grow bg-emerald-950 border border-emerald-900 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="p-2 bg-amber-500 text-emerald-950 rounded-lg hover:bg-amber-400 cursor-pointer"
                          >
                            <Send className="h-3 w-3" />
                          </button>
                        </form>
                      </motion.div>
                    )}

                  </div>

                </div>
              </motion.div>
            )}

            {/* PROFILE EDITOR */}
            {activeSubTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6 text-left"
                id="dashboard-profile-section"
              >
                <div className="border-b border-emerald-900/50 pb-4">
                  <h3 className="font-sans font-bold text-xl text-white">Account Profile Details</h3>
                </div>

                <form onSubmit={handleProfileSave} className="max-w-md space-y-4 text-xs font-sans">
                  
                  <div className="space-y-1.5">
                    <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Account Email (Static)</label>
                    <input
                      type="text"
                      disabled
                      value={profile.email}
                      className="w-full bg-emerald-900/20 border border-emerald-900/50 rounded-xl p-3 text-emerald-300 cursor-not-allowed font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="py-3 px-6 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    Save Changes
                  </button>

                  {saveSuccess && (
                    <p className="text-emerald-400 font-mono font-semibold flex items-center gap-1 mt-2">
                      <CheckCircle2 className="h-4 w-4" />
                      Changes updated successfully on server!
                    </p>
                  )}

                </form>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
