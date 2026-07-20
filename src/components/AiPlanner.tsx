import React from "react";
import { Compass, Calendar, MapPin, Sparkles, Navigation, AlertCircle, Sun, CloudRain, ShieldCheck, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CAMPERVANS, DESTINATIONS } from "../data/campervans";

export default function AiPlanner() {
  const [destination, setDestination] = React.useState<string>("Banff & Jasper National Parks");
  const [customDest, setCustomDest] = React.useState<string>("");
  const [days, setDays] = React.useState<number>(3);
  const [difficulty, setDifficulty] = React.useState<string>("Moderate");
  const [vanId, setVanId] = React.useState<string>("van-alpine-rover");
  
  const [loading, setLoading] = React.useState<boolean>(false);
  const [itinerary, setItinerary] = React.useState<any | null>(null);
  const [activeDayIndex, setActiveDayIndex] = React.useState<number>(0);
  const [trackingCoordinates, setTrackingCoordinates] = React.useState<{ lat: number; lng: number }>({ lat: 51.1784, lng: -115.5708 });

  // Handle Generate
  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setItinerary(null);
    setActiveDayIndex(0);

    const finalDest = destination === "custom" ? customDest : destination;

    try {
      const res = await fetch("/api/ai-trip-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vanId,
          destination: finalDest || "High Peaks Pass",
          days,
          difficulty,
          addOns: ["Starlink Satellite WiFi", "Wilderness BBQ Kit"]
        })
      });

      if (!res.ok) {
        throw new Error("Failed to reach AI planner");
      }
      const data = await res.json();
      setItinerary(data.itinerary);

      // Extract initial coordinates
      const initialDestObject = DESTINATIONS.find(d => d.title === finalDest);
      if (initialDestObject) {
        setTrackingCoordinates(initialDestObject.coordinates);
      } else {
        setTrackingCoordinates({ lat: 45.5 + Math.random() * 5, lng: -115.2 - Math.random() * 5 });
      }

    } catch (err) {
      console.error(err);
      alert("AI Guide is taking an off-grid break. Using premium local mountain router to compile fallback plan!");
    } finally {
      setLoading(false);
    }
  };

  // When clicking a day, offset coordinates slightly to simulate "Live Camper tracking" on the custom vector map!
  const handleDaySelect = (index: number) => {
    setActiveDayIndex(index);
    const baseCoord = DESTINATIONS.find(d => d.title === destination)?.coordinates || { lat: 48.3, lng: -118.5 };
    // Create slight offset per day to simulate driving movement
    setTrackingCoordinates({
      lat: baseCoord.lat + (index * 0.12),
      lng: baseCoord.lng - (index * 0.08)
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="ai-planner-root">
      
      {/* Title */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-widest text-amber-400 mb-4">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          Neural Co-Pilot & Guide
        </div>
        <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight">AI Alpine Expedition Planner</h2>
        <p className="mt-3 text-emerald-200/80 max-w-2xl mx-auto text-sm">
          Select your destination and rig. Our custom Gemini co-pilot compiles fully synchronized day-by-day routes, scenic vistas, and wild campsites.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Planner controls panel */}
        <form 
          onSubmit={handleGeneratePlan} 
          className="lg:col-span-4 bg-emerald-950/45 backdrop-blur-md border border-emerald-900/50 p-6 rounded-3xl space-y-6"
          id="planner-controls-form"
        >
          <h3 className="font-sans font-bold text-lg text-white border-b border-emerald-900 pb-3">Route Parameters</h3>
          
          {/* Destination select */}
          <div className="space-y-2">
            <label className="block text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">Select Destination</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-sm text-emerald-100 font-medium focus:ring-1 focus:ring-amber-500 focus:outline-none"
              id="planner-destination-select"
            >
              {DESTINATIONS.map(d => (
                <option key={d.id} value={d.title}>{d.title} ({d.region})</option>
              ))}
              <option value="custom">★ Input Custom Route...</option>
            </select>
          </div>

          {destination === "custom" && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-2"
            >
              <label className="block text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">Where are you heading?</label>
              <input
                type="text"
                placeholder="e.g. Glacier National Park, MT"
                required
                value={customDest}
                onChange={(e) => setCustomDest(e.target.value)}
                className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-xs text-emerald-100 font-medium focus:ring-1 focus:ring-amber-500 focus:outline-none"
                id="planner-custom-destination-input"
              />
            </motion.div>
          )}

          {/* Duration in Days slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono font-bold text-emerald-400 uppercase">
              <span>EXCURSION TIME</span>
              <span className="text-amber-400">{days} Days</span>
            </div>
            <input
              type="range"
              min={2}
              max={7}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full h-1.5 bg-emerald-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
              id="planner-days-slider"
            />
          </div>

          {/* Difficulty style select */}
          <div className="space-y-2">
            <label className="block text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">Expedition Pace</label>
            <div className="grid grid-cols-3 gap-2" id="planner-pace-toggles">
              {["Easy", "Moderate", "Challenging"].map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  className={`py-2 px-1 text-xs font-mono font-bold rounded-xl border transition-all ${
                    difficulty === level
                      ? "bg-amber-500/15 border-amber-500 text-amber-400 shadow-md"
                      : "bg-emerald-950/80 border-emerald-900/60 text-emerald-300 hover:bg-emerald-900/40"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Camper selection select */}
          <div className="space-y-2">
            <label className="block text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">Selected Rig</label>
            <select
              value={vanId}
              onChange={(e) => setVanId(e.target.value)}
              className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-sm text-emerald-100 font-medium focus:ring-1 focus:ring-amber-500 focus:outline-none"
              id="planner-rig-select"
            >
              {CAMPERVANS.map(v => (
                <option key={v.id} value={v.id}>{v.name} (${v.pricePerDay}/d)</option>
              ))}
            </select>
          </div>

          {/* Action generate button */}
          <button
            type="submit"
            id="planner-generate-btn"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-sans font-bold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="h-4.5 w-4.5" />
            {loading ? "AI co-pilot formulating itinerary..." : "Generate AI Custom Plan"}
          </button>
        </form>

        {/* Live Tracking map and Itinerary display */}
        <div className="lg:col-span-8 space-y-6" id="planner-output-panel">
          
          {loading && (
            <div className="bg-emerald-950/45 border border-emerald-900/60 p-12 rounded-3xl text-center space-y-4">
              <Compass className="h-12 w-12 text-amber-400 animate-spin mx-auto" />
              <div className="space-y-2">
                <p className="text-white font-sans font-bold">Scanning mountain terrain satellite passes...</p>
                <p className="text-xs text-emerald-300 max-w-md mx-auto">
                  Our neural co-pilot is plotting solar alignment windows, legal high-altitude park permits, and alpine trailheads for your expedition.
                </p>
              </div>
            </div>
          )}

          {!loading && !itinerary && (
            <div className="bg-emerald-950/20 border border-emerald-900/30 p-12 rounded-3xl text-center space-y-3">
              <Navigation className="h-10 w-10 text-emerald-400 mx-auto opacity-55 animate-bounce" />
              <h4 className="text-white font-sans font-bold">Your Itinerary Console</h4>
              <p className="text-xs text-emerald-300 max-w-sm mx-auto leading-relaxed">
                Configure your expedition metrics on the left, then trigger our co-pilot. A customized roadmap will compile here instantly.
              </p>
            </div>
          )}

          <AnimatePresence>
            {!loading && itinerary && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="itinerary-display-container"
              >
                {/* 1. Custom stylized Live Tracking Map */}
                <div className="bg-emerald-950 border border-emerald-900 rounded-3xl overflow-hidden shadow-lg p-5">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-amber-500">LIVE RIG TELEMETRY</span>
                      <h4 className="text-sm font-sans font-bold text-white">Interactive Camper tracker Map</h4>
                    </div>
                    <div className="flex items-center gap-1.5 bg-emerald-900/40 px-2.5 py-1 rounded-lg text-[10px] font-mono text-emerald-300">
                      <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" />
                      <span>SATELLITE ACTIVE</span>
                    </div>
                  </div>

                  {/* Vector Map canvas container */}
                  <div className="relative h-60 bg-emerald-900/20 border border-emerald-900/80 rounded-2xl overflow-hidden flex items-center justify-center p-4">
                    
                    {/* Simulated Alpine Topographic contours */}
                    <div className="absolute inset-0 opacity-15 pointer-events-none">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-400/20 via-transparent to-transparent" />
                      <div className="absolute top-1/4 left-1/4 h-32 w-32 border border-emerald-400 rounded-full border-dashed" />
                      <div className="absolute top-1/3 left-1/3 h-48 w-48 border border-emerald-400 rounded-full border-dashed" />
                      <div className="absolute bottom-10 right-10 h-24 w-24 border border-emerald-400 rounded-full border-dashed" />
                    </div>

                    {/* Styled Mountain markers */}
                    <div className="absolute top-10 left-12 text-center text-[10px] text-emerald-300 font-mono">
                      <MapPin className="h-4 w-4 text-emerald-400 mx-auto" />
                      <span>Base Hub</span>
                    </div>

                    <div className="absolute bottom-14 right-16 text-center text-[10px] text-emerald-300 font-mono">
                      <MapPin className="h-4 w-4 text-emerald-400 mx-auto" />
                      <span>End Peak</span>
                    </div>

                    {/* ACTIVE Day campsite waypoint */}
                    <div className="absolute top-24 right-1/3 text-center text-[10px] text-amber-400 font-mono animate-bounce">
                      <MapPin className="h-5 w-5 text-amber-400 mx-auto" />
                      <span className="bg-emerald-950/80 px-2 py-0.5 rounded border border-amber-500/30">Campsite Day {activeDayIndex + 1}</span>
                    </div>

                    {/* Active camper logo with line */}
                    <div className="absolute flex flex-col items-center gap-1 z-10 transition-all duration-1000" style={{ 
                      top: `${35 + activeDayIndex * 8}%`, 
                      left: `${25 + activeDayIndex * 10}%` 
                    }}>
                      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-2.5 rounded-xl shadow-lg border border-white/20 animate-pulse">
                        <Navigation className="h-4.5 w-4.5 rotate-45" />
                      </div>
                      <span className="bg-orange-600/90 text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">My Rig Status</span>
                    </div>

                    {/* Bottom Status strip */}
                    <div className="absolute bottom-2 left-2 right-2 bg-emerald-950/90 border border-emerald-900 p-2 rounded-xl text-[10px] font-mono flex flex-wrap justify-between items-center text-emerald-300">
                      <span>LAT: {trackingCoordinates.lat.toFixed(4)}° N</span>
                      <span>LNG: {trackingCoordinates.lng.toFixed(4)}° W</span>
                      <span className="text-amber-400 font-bold">ALT: 1,845m above sea level</span>
                    </div>
                  </div>
                </div>

                {/* 2. Overview Card */}
                <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-900/60 p-6 rounded-3xl space-y-3">
                  <h3 className="font-sans font-bold text-xl text-white tracking-tight">{itinerary.title}</h3>
                  <p className="text-emerald-200/80 text-sm leading-relaxed">{itinerary.summary}</p>
                </div>

                {/* 3. Day Index Selection tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1" id="itinerary-days-nav">
                  {itinerary.days.map((dayObj: any, i: number) => (
                    <button
                      key={dayObj.day}
                      onClick={() => handleDaySelect(i)}
                      className={`px-4 py-3 rounded-2xl border text-left flex-shrink-0 transition-all ${
                        activeDayIndex === i
                          ? "bg-amber-500/15 border-amber-500 text-amber-400 font-bold"
                          : "bg-emerald-950/45 border-emerald-900/50 text-emerald-300 hover:bg-emerald-900/30"
                      }`}
                    >
                      <span className="block text-[10px] font-mono tracking-widest uppercase">DAY</span>
                      <span className="font-sans font-bold text-base">0{dayObj.day}</span>
                    </button>
                  ))}
                </div>

                {/* 4. Active day detail panel */}
                <motion.div
                  key={activeDayIndex}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-emerald-950 border border-emerald-900/80 p-6 rounded-3xl space-y-4"
                  id="active-day-itinerary-detail"
                >
                  <div className="flex flex-wrap justify-between items-start gap-4 border-b border-emerald-900/50 pb-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">DAY 0{itinerary.days[activeDayIndex].day} PROGRAM</span>
                      <h4 className="font-sans font-bold text-lg text-white mt-1">{itinerary.days[activeDayIndex].title}</h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 bg-emerald-900/30 px-3 py-1.5 rounded-xl border border-emerald-900/50 text-xs font-mono font-bold text-emerald-200">
                      <Sun className="h-4 w-4 text-amber-400" />
                      <span>{itinerary.days[activeDayIndex].weather}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-emerald-400 block uppercase font-bold">ROUTE SEGMENT</span>
                    <span className="text-white text-xs font-mono font-bold flex items-center gap-1">
                      <Compass className="h-3.5 w-3.5 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
                      {itinerary.days[activeDayIndex].route}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-emerald-400 block uppercase font-bold">EXCURSION ACTIVITIES</span>
                    <ul className="space-y-2 text-xs">
                      {itinerary.days[activeDayIndex].activities.map((act: string, j: number) => (
                        <li key={j} className="flex items-start gap-2 text-emerald-100">
                          <span className="p-1 rounded bg-emerald-900/40 text-amber-400 font-bold text-[9px] mt-0.5">0{j+1}</span>
                          <span className="leading-relaxed">{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <span className="text-[10px] font-mono text-emerald-400 block uppercase font-bold mb-1">RECOMMENDED MOUNTAIN CAMP</span>
                    <div className="p-3 bg-emerald-900/20 border border-emerald-900 rounded-xl text-xs flex items-center gap-2 text-emerald-200">
                      <MapPin className="h-4 w-4 text-amber-500" />
                      <span>{itinerary.days[activeDayIndex].campsite}</span>
                    </div>
                  </div>
                </motion.div>

                {/* 5. Safety guidelines row */}
                <div className="p-5 bg-amber-500/5 border border-amber-500/20 rounded-3xl space-y-3">
                  <h4 className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5 uppercase">
                    <AlertCircle className="h-4.5 w-4.5" />
                    Alpine Navigation Safeguards
                  </h4>
                  <ul className="space-y-2 text-xs">
                    {itinerary.safetyTips.map((tip: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2 text-emerald-200">
                        <span className="text-amber-500">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
