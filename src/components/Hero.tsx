import React from "react";
import { Compass, Calendar, Users, SlidersHorizontal, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { CamperCategory } from "../types";

interface HeroProps {
  onSearch: (filters: { category: string; sleeps: number; startDate: string; endDate: string }) => void;
  setActiveTab: (tab: string) => void;
}

export default function Hero({ onSearch, setActiveTab }: HeroProps) {
  const [category, setCategory] = React.useState<string>("All");
  const [sleeps, setSleeps] = React.useState<number>(2);
  const [startDate, setStartDate] = React.useState<string>("");
  const [endDate, setEndDate] = React.useState<string>("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ category, sleeps, startDate, endDate });
    setActiveTab("explore");
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-emerald-950 overflow-hidden py-16" id="hero-section">
      {/* Background Graphic Patterns */}
      <div className="absolute inset-0 z-0 opacity-25">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-sky-400/25 rounded-full filter blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-amber-500/15 rounded-full filter blur-[150px]" />
      </div>

      {/* Styled Mountain Vector Line Accents */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-emerald-950 to-transparent z-10" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        
        {/* Slogan */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-emerald-900/60 border border-emerald-800/80 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-6"
        >
          <Compass className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: '8s' }} />
          Premium Off-Grid Mountain Fleet
        </motion.div>

        {/* Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.1] max-w-4xl mx-auto"
        >
          Park Anywhere. <br />
          <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-sky-400 bg-clip-text text-transparent">
            Wake Up to Pristine Peaks.
          </span>
        </motion.h1>

        {/* Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-emerald-100/90 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed"
        >
          Experience luxurious backcountry liberty. MountainCamp Vans pairs custom,
          handcrafted four-wheel-drive campervans with high-speed Starlink WiFi and robust solar reserves.
        </motion.p>

        {/* Interactive Advanced Search Engine Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-12 max-w-5xl mx-auto bg-emerald-900/40 backdrop-blur-xl border border-emerald-800/60 p-5 sm:p-6 rounded-3xl shadow-2xl"
          id="hero-search-container"
        >
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end text-left">
            
            {/* Category selection */}
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-emerald-300">
                Vehicle Category
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-emerald-950/80 border border-emerald-800/80 rounded-2xl px-4 py-3 text-sm text-emerald-100 font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none appearance-none"
                  id="category-select"
                >
                  <option value="All">All Categories</option>
                  <option value="Economy">Economy</option>
                  <option value="Standard">Standard</option>
                  <option value="Premium">Premium</option>
                  <option value="Luxury">Luxury</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-emerald-400">
                  <SlidersHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Capacity (sleeps) */}
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-emerald-300">
                Sleeper Capacity
              </label>
              <div className="relative">
                <select
                  value={sleeps}
                  onChange={(e) => setSleeps(Number(e.target.value))}
                  className="w-full bg-emerald-950/80 border border-emerald-800/80 rounded-2xl px-4 py-3 text-sm text-emerald-100 font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none appearance-none"
                  id="sleeps-select"
                >
                  <option value="2">2+ Sleepers</option>
                  <option value="3">3+ Sleepers</option>
                  <option value="4">4+ Sleepers</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-emerald-400">
                  <Users className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Dates range */}
            <div className="space-y-2 md:col-span-1">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-emerald-300">
                Departure & Return Dates
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-emerald-950/80 border border-emerald-800/80 rounded-2xl px-3 py-3 text-xs text-emerald-100 font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    placeholder="Depart"
                    id="start-date-input"
                  />
                </div>
                <div className="relative">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-emerald-950/80 border border-emerald-800/80 rounded-2xl px-3 py-3 text-xs text-emerald-100 font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    placeholder="Return"
                    id="end-date-input"
                  />
                </div>
              </div>
            </div>

            {/* Action Search Button */}
            <div>
              <button
                type="submit"
                id="search-rigs-button"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-sans font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-orange-600/20 hover:shadow-orange-600/35 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Compass className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: '20s' }} />
                Locate Available Rigs
              </button>
            </div>

          </form>

          {/* Quick Stats Banner */}
          <div className="mt-5 pt-4 border-t border-emerald-800/40 flex flex-wrap justify-center sm:justify-between items-center gap-4 text-xs text-emerald-200/80 font-mono" id="hero-quick-stats">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber-500" />
              Primary Hub: Calgary & Vancouver Base
            </span>
            <span className="hidden sm:inline">|</span>
            <span>✓ Unlimited Backcountry Road Miles Included</span>
            <span className="hidden sm:inline">|</span>
            <span className="text-amber-400">★ 4.9 Average Expedition Rating</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
