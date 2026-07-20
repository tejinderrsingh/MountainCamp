import React from "react";
import { Star, Heart, Flame, Fuel, Eye, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { Campervan } from "../types";

interface CamperCardProps {
  van: Campervan;
  isWishlisted: boolean;
  onToggleWishlist: (vanId: string) => void;
  onSelect: (van: Campervan) => void;
  key?: string;
}

export default function CamperCard({
  van,
  isWishlisted,
  onToggleWishlist,
  onSelect
}: CamperCardProps) {
  
  // Custom badges/tags
  const getCategoryStyles = (category: string) => {
    switch (category) {
      case "Luxury":
        return "bg-amber-500/20 text-amber-400 border-amber-500/40";
      case "Premium":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
      case "Standard":
        return "bg-sky-500/20 text-sky-400 border-sky-500/40";
      default:
        return "bg-slate-500/20 text-slate-300 border-slate-500/30";
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="bg-emerald-950/45 backdrop-blur-md border border-emerald-900/50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-emerald-900/20 flex flex-col h-full"
      id={`camper-card-${van.id}`}
    >
      {/* Visual Header */}
      <div className="relative aspect-video w-full overflow-hidden bg-emerald-900/30 group">
        <img
          src={van.images[0]}
          alt={van.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        
        {/* Wishlist Trigger */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(van.id);
          }}
          className="absolute top-4 right-4 p-2.5 bg-emerald-950/80 backdrop-blur-md hover:bg-emerald-900/90 rounded-full border border-emerald-800/60 text-white shadow-md transition-colors"
          aria-label="Toggle wishlist"
          id={`wishlist-btn-${van.id}`}
        >
          <Heart 
            className={`h-4.5 w-4.5 transition-colors ${
              isWishlisted 
                ? "fill-red-500 text-red-500" 
                : "text-emerald-200 hover:text-white"
            }`} 
          />
        </button>

        {/* Category Label */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className={`px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider uppercase border rounded-lg ${getCategoryStyles(van.category)}`}>
            {van.category}
          </span>
          {van.amenities.wifi && (
            <span className="bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-lg text-[10px] font-mono uppercase font-bold flex items-center gap-1">
              Starlink
            </span>
          )}
        </div>
      </div>

      {/* Narrative Info */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-sans font-bold text-lg text-white group-hover:text-amber-400 transition-colors">
              {van.name}
            </h3>
            <div className="flex items-center gap-1 bg-emerald-900/30 px-2 py-1 rounded-lg text-xs font-mono font-bold text-amber-400">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{van.rating.toFixed(1)}</span>
            </div>
          </div>
          <p className="text-emerald-200/80 text-xs mt-1.5 line-clamp-2">
            {van.tagline}
          </p>

          {/* Key Specs Row */}
          <div className="grid grid-cols-2 gap-y-2 gap-x-4 mt-5 border-t border-b border-emerald-900/40 py-3.5 text-xs text-emerald-200">
            <div className="flex items-center gap-2">
              <span className="text-amber-500 font-mono font-bold text-xs">🛏</span>
              <span>Sleeps {van.specs.sleeps}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-500 font-mono font-bold text-xs">💺</span>
              <span>Seats {van.specs.seats}</span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="h-3.5 w-3.5 text-amber-500" />
              <span className="truncate">{van.specs.fuelType}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-500 font-mono font-bold text-xs">⚙</span>
              <span>{van.specs.transmission}</span>
            </div>
          </div>
        </div>

        {/* Footer price & trigger */}
        <div className="mt-6 pt-2 flex items-center justify-between gap-4">
          <div>
            <span className="block text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-bold">EXCURSION RATE</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-mono font-bold text-white">${van.pricePerDay}</span>
              <span className="text-xs text-emerald-300 font-medium">/ day</span>
            </div>
          </div>
          
          <button
            onClick={() => onSelect(van)}
            id={`select-van-btn-${van.id}`}
            className="flex items-center gap-1.5 bg-emerald-800 hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-600 hover:shadow-orange-600/10 hover:shadow-lg text-white font-sans font-semibold text-xs py-2.5 px-4 rounded-xl transition-all duration-300 border border-emerald-700/60 hover:border-transparent cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            Specs & Booking
          </button>
        </div>
      </div>
    </motion.div>
  );
}
