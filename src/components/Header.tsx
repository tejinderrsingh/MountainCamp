import React from "react";
import { Compass, Menu, X, ShieldAlert, Star, Bell, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: UserProfile;
  toggleEmergency: () => void;
  sosTriggered: boolean;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  profile,
  toggleEmergency,
  sosTriggered,
  isAdmin,
  setIsAdmin
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "explore", label: "Explore Fleet" },
    { id: "destinations", label: "Destinations" },
    { id: "pricing", label: "Add-Ons & Rates" },
    { id: "blog", label: "Blog" },
    { id: "about", label: "About Us" },
    { id: "dashboard", label: "My Trips" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-emerald-950/85 backdrop-blur-md border-b border-emerald-900/40 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab("home")} 
            className="flex items-center gap-2.5 cursor-pointer group"
            id="logo-container"
          >
            <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-md group-hover:rotate-6 transition-transform duration-300">
              <Compass className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="font-sans font-bold text-xl tracking-tight bg-gradient-to-r from-white via-emerald-100 to-amber-400 bg-clip-text text-transparent">
                MountainCamp
              </span>
              <span className="block text-[10px] font-mono tracking-widest uppercase text-amber-500 font-semibold -mt-1">
                Vans & Rig Journeys
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsAdmin(false);
                }}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === item.id && !isAdmin
                    ? "text-amber-400 bg-emerald-900/50"
                    : "text-emerald-100/90 hover:text-white hover:bg-emerald-900/30"
                }`}
              >
                {item.label}
                {activeTab === item.id && !isAdmin && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Actions Panel */}
          <div className="hidden md:flex items-center gap-4">
            {/* Admin Toggle */}
            <button
              id="admin-panel-toggle"
              onClick={() => setIsAdmin(!isAdmin)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase border transition-all ${
                isAdmin 
                  ? "bg-amber-500/20 border-amber-500 text-amber-400 shadow-sm"
                  : "bg-emerald-900/30 border-emerald-800/80 text-emerald-300 hover:bg-emerald-900/60"
              }`}
            >
              {isAdmin ? "Admin Active" : "Admin Panel"}
            </button>

            {/* Loyalty Points Badge */}
            <div className="flex items-center gap-1.5 bg-emerald-900/40 border border-emerald-800/70 px-3 py-1.5 rounded-xl text-xs" id="loyalty-badge">
              <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
              <span className="font-mono font-bold text-amber-300">{profile.loyaltyPoints}</span>
              <span className="text-emerald-200">pts</span>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 hover:bg-emerald-900/50 rounded-xl text-emerald-200 hover:text-white transition-colors"
                id="notification-bell"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-amber-500 rounded-full animate-pulse" />
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute right-0 mt-3 w-80 bg-emerald-950 border border-emerald-800/80 rounded-2xl shadow-2xl p-4 text-left z-50 backdrop-blur-xl"
                  >
                    <h4 className="font-sans font-bold text-sm text-emerald-100 border-b border-emerald-900 pb-2 mb-2 flex items-center justify-between">
                      <span>Adventure Alerts</span>
                      <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-mono">2 NEW</span>
                    </h4>
                    <div className="space-y-3 text-xs">
                      <div className="p-2 bg-emerald-900/30 rounded-lg border-l-2 border-amber-500">
                        <p className="text-emerald-100 font-medium">Glacier Vista Loft reserved!</p>
                        <p className="text-emerald-300 mt-0.5">Your luxury mountain expedition begins August 20, 2026.</p>
                      </div>
                      <div className="p-2 bg-emerald-900/30 rounded-lg border-l-2 border-emerald-500">
                        <p className="text-emerald-100 font-medium">Earned 124 Loyalty Points</p>
                        <p className="text-emerald-300 mt-0.5">Completed trip points have been loaded to your wallet.</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Emergency SOS Button */}
            <button
              id="sos-button"
              onClick={toggleEmergency}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${
                sosTriggered
                  ? "bg-red-600 text-white animate-pulse"
                  : "bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white"
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
              {sosTriggered ? "SOS Dispatched" : "Emergency SOS"}
            </button>

            {/* User Avatar */}
            <div 
              onClick={() => setActiveTab("dashboard")} 
              className="flex items-center gap-2.5 cursor-pointer pl-2 border-l border-emerald-900/60"
              id="avatar-button"
            >
              <img 
                src={profile.avatar} 
                alt="Tejinder" 
                className="h-9 w-9 rounded-xl border-2 border-amber-500/80 object-cover" 
              />
            </div>
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleEmergency}
              className={`p-2 rounded-xl text-xs ${sosTriggered ? "bg-red-600 text-white animate-pulse" : "bg-red-500/20 text-red-400"}`}
            >
              <ShieldAlert className="h-5 w-5" />
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 hover:bg-emerald-900/50 rounded-xl"
              id="mobile-menu-btn"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-emerald-950 border-t border-emerald-900/50"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsAdmin(false);
                    setMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-medium ${
                    activeTab === item.id && !isAdmin
                      ? "text-amber-400 bg-emerald-900/60"
                      : "text-emerald-100 hover:bg-emerald-900/30"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-emerald-900/50 pt-3 mt-3 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setIsAdmin(!isAdmin);
                    setMenuOpen(false);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-mono uppercase bg-amber-500/10 border border-amber-500/30 text-amber-400"
                >
                  {isAdmin ? "Admin: ON" : "Open Admin Panel"}
                </button>
                <div className="flex items-center gap-1.5 bg-emerald-900/60 px-3 py-1.5 rounded-xl text-xs text-amber-300">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{profile.loyaltyPoints} Loyalty Points</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
