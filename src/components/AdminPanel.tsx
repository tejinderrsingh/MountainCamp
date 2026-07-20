import React from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { ShieldCheck, TrendingUp, Users, Compass, AlertCircle, Wrench, RefreshCw, Plus, Check, CheckCircle2, DollarSign } from "lucide-react";
import { motion } from "motion/react";
import { Campervan, Booking } from "../types";

interface AdminPanelProps {
  campervans: Campervan[];
  bookings: Booking[];
  onUpdateBookingStatus: (id: string, status: "Confirmed" | "Completed" | "Cancelled") => void;
}

export default function AdminPanel({
  campervans,
  bookings,
  onUpdateBookingStatus
}: AdminPanelProps) {
  const [activeAdminTab, setActiveAdminTab] = React.useState<"overview" | "bookings" | "maintenance" | "coupons">("overview");
  
  // Simulated admin local states
  const [metrics, setMetrics] = React.useState({
    totalRevenue: 34800,
    activeRentals: 2,
    pendingMaintenance: 1,
    vans: [
      { id: "van-alpine-rover", name: "Alpine Summit Rover", mileage: 12450, status: "Ready", engineTemp: "Normal", tirePressure: "36 PSI" },
      { id: "van-glacier-loft", name: "Glacier Vista Loft", mileage: 8200, status: "Ready", engineTemp: "Normal", tirePressure: "38 PSI" },
      { id: "van-horizon-cruiser", name: "Horizon Eco-Explorer", mileage: 18900, status: "Needs Service", engineTemp: "Warm (92C)", tirePressure: "31 PSI" },
      { id: "van-valley-scout", name: "Valley Scout Lite", mileage: 24300, status: "Ready", engineTemp: "Normal", tirePressure: "35 PSI" }
    ]
  });

  const [coupons, setCoupons] = React.useState([
    { code: "EXPLORE50", discount: "50$ Flat", active: true, usage: 14 },
    { code: "MOUNTAIN20", discount: "20% Off Base", active: true, usage: 8 },
    { code: "SUMMER99", discount: "99$ Off", active: false, usage: 22 }
  ]);

  const [newCouponCode, setNewCouponCode] = React.useState("");
  const [newCouponDiscount, setNewCouponDiscount] = React.useState("");

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim() || !newCouponDiscount.trim()) return;
    setCoupons([
      ...coupons,
      { code: newCouponCode.toUpperCase().trim(), discount: newCouponDiscount, active: true, usage: 0 }
    ]);
    setNewCouponCode("");
    setNewCouponDiscount("");
  };

  const handleServiceRig = (vanId: string) => {
    setMetrics(prev => ({
      ...prev,
      vans: prev.vans.map(v => v.id === vanId ? { ...v, status: "Ready", engineTemp: "Normal", tirePressure: "36 PSI" } : v)
    }));
  };

  const revenueHistoryData = [
    { month: "Jan", revenue: 4200 },
    { month: "Feb", revenue: 5800 },
    { month: "Mar", revenue: 8900 },
    { month: "Apr", revenue: 12400 },
    { month: "May", revenue: 15900 },
    { month: "Jun", revenue: 22800 },
    { month: "Jul", revenue: 34800 }
  ];

  const fleetDistributionData = [
    { name: "Alpine Rover", utilization: 85 },
    { name: "Glacier Loft", utilization: 95 },
    { name: "Horizon Eco", utilization: 60 },
    { name: "Valley Scout", utilization: 74 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="admin-panel-root">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-emerald-900 pb-6 mb-8 gap-4">
        <div className="text-left">
          <div className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2">
            <ShieldCheck className="h-4 w-4" />
            Control Tower Secure Admin Access
          </div>
          <h2 className="font-sans font-bold text-3xl text-white tracking-tight">MountainCamp Fleet Console</h2>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-2 bg-emerald-950 p-1.5 rounded-2xl border border-emerald-900/60 font-mono text-xs font-bold" id="admin-tabs">
          {[
            { id: "overview", label: "Fleet Metrics" },
            { id: "bookings", label: "Bookings Matrix" },
            { id: "maintenance", label: "Maintenance Board" },
            { id: "coupons", label: "Promo Manager" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeAdminTab === tab.id
                  ? "bg-amber-500 text-emerald-950 font-bold shadow"
                  : "text-emerald-300 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ADMIN PANELS VIEW */}
      {activeAdminTab === "overview" && (
        <div className="space-y-8" id="admin-metrics-view">
          
          {/* Key Metrics row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-900/60 p-5 rounded-2xl text-left font-mono">
              <span className="block text-[10px] text-emerald-400 uppercase tracking-widest font-bold">TOTAL GROSS REVENUE</span>
              <div className="flex items-center gap-1.5 mt-2">
                <DollarSign className="h-5 w-5 text-amber-500" />
                <span className="text-2xl font-bold text-white">${metrics.totalRevenue}</span>
              </div>
              <span className="block text-[10px] text-emerald-300 mt-2 flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                +24.5% Since Peak Summer Launch
              </span>
            </div>

            <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-900/60 p-5 rounded-2xl text-left font-mono">
              <span className="block text-[10px] text-emerald-400 uppercase tracking-widest font-bold">ACTIVE FLIGHTS BOOKED</span>
              <div className="flex items-center gap-1.5 mt-2">
                <Compass className="h-5 w-5 text-sky-400" />
                <span className="text-2xl font-bold text-white">{bookings.length}</span>
              </div>
              <span className="block text-[10px] text-emerald-300 mt-2">
                Across 4 rig categories (Economy - Luxury)
              </span>
            </div>

            <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-900/60 p-5 rounded-2xl text-left font-mono">
              <span className="block text-[10px] text-emerald-400 uppercase tracking-widest font-bold">ACTIVE ON-THE-ROAD</span>
              <div className="flex items-center gap-1.5 mt-2">
                <Users className="h-5 w-5 text-emerald-400" />
                <span className="text-2xl font-bold text-white">{metrics.activeRentals} Rigs</span>
              </div>
              <span className="block text-[10px] text-emerald-300 mt-2">
                Live telemetry linked directly to satellite
              </span>
            </div>

            <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-900/60 p-5 rounded-2xl text-left font-mono">
              <span className="block text-[10px] text-emerald-400 uppercase tracking-widest font-bold">MAINTENANCE ALERTS</span>
              <div className="flex items-center gap-1.5 mt-2">
                <Wrench className="h-5 w-5 text-orange-500 animate-bounce" />
                <span className="text-2xl font-bold text-orange-500">
                  {metrics.vans.filter(v => v.status === "Needs Service").length} Urgent
                </span>
              </div>
              <span className="block text-[10px] text-emerald-300 mt-2">
                Awaiting fluid inspection logs
              </span>
            </div>

          </div>

          {/* Visual Recharts Area and Bar Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Area Chart: Monthly Revenue */}
            <div className="bg-emerald-950/45 border border-emerald-900/50 p-5 rounded-3xl text-left shadow-lg">
              <h3 className="font-sans font-bold text-base text-white mb-4">Monthly Gross Operations Revenue ($)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueHistoryData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#16432b" />
                    <XAxis dataKey="month" stroke="#34d399" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                    <YAxis stroke="#34d399" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0d2e1c', border: '1px solid #16432b', borderRadius: '12px' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar Chart: Rig category usage */}
            <div className="bg-emerald-950/45 border border-emerald-900/50 p-5 rounded-3xl text-left shadow-lg">
              <h3 className="font-sans font-bold text-base text-white mb-4">Fleet Allocation & Utilization Rate (%)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fleetDistributionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#16432b" />
                    <XAxis dataKey="name" stroke="#34d399" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                    <YAxis stroke="#34d399" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0d2e1c', border: '1px solid #16432b', borderRadius: '12px' }} />
                    <Bar dataKey="utilization" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* BOOKING LIST VIEW */}
      {activeAdminTab === "bookings" && (
        <div className="bg-emerald-950/45 border border-emerald-900/60 rounded-3xl p-6" id="admin-bookings-view">
          <div className="border-b border-emerald-900 pb-3 mb-4 flex justify-between items-center text-left">
            <h3 className="font-sans font-bold text-lg text-white">Central Bookings Registrar</h3>
            <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">{bookings.length} reservations</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-emerald-900/50 text-emerald-400 font-mono">
                  <th className="py-3 px-2">RESERVATION ID</th>
                  <th className="py-3 px-2">CUSTOMER</th>
                  <th className="py-3 px-2">RIG</th>
                  <th className="py-3 px-2">DATES</th>
                  <th className="py-3 px-2">TOTAL</th>
                  <th className="py-3 px-2">STATUS</th>
                  <th className="py-3 px-2 text-right">ACTION DISPATCH</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-900/30 text-emerald-100">
                {bookings.map((bk) => (
                  <tr key={bk.id} className="hover:bg-emerald-900/10">
                    <td className="py-4 px-2 font-mono font-bold text-amber-400">{bk.id}</td>
                    <td className="py-4 px-2">
                      <span className="block font-bold">{bk.customerDetails.name}</span>
                      <span className="block text-[10px] text-emerald-400">{bk.customerDetails.email}</span>
                    </td>
                    <td className="py-4 px-2 font-sans font-semibold">{bk.campervanName}</td>
                    <td className="py-4 px-2 font-mono">{bk.startDate} to {bk.endDate}</td>
                    <td className="py-4 px-2 font-mono font-bold">${bk.totalPrice}</td>
                    <td className="py-4 px-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                        bk.status === "Confirmed" ? "bg-emerald-500/15 text-emerald-400" :
                        bk.status === "Completed" ? "bg-sky-500/15 text-sky-400" : "bg-red-500/15 text-red-400"
                      }`}>
                        {bk.status}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-right space-x-1.5">
                      {bk.status === "Confirmed" && (
                        <>
                          <button
                            onClick={() => onUpdateBookingStatus(bk.id, "Completed")}
                            className="bg-emerald-900 hover:bg-emerald-800 text-emerald-300 hover:text-white px-2 py-1 rounded text-[10px] font-mono font-bold uppercase cursor-pointer"
                          >
                            Mark Completed
                          </button>
                          <button
                            onClick={() => onUpdateBookingStatus(bk.id, "Cancelled")}
                            className="bg-red-500/10 hover:bg-red-600 hover:text-white text-red-400 px-2 py-1 rounded text-[10px] font-mono font-bold uppercase cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {bk.status !== "Confirmed" && (
                        <span className="text-[10px] text-emerald-400/50 italic">Closed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FLEET MAINTENANCE VIEW */}
      {activeAdminTab === "maintenance" && (
        <div className="bg-emerald-950/45 border border-emerald-900/60 rounded-3xl p-6 text-left" id="admin-maintenance-view">
          <div className="border-b border-emerald-900 pb-3 mb-6">
            <h3 className="font-sans font-bold text-lg text-white">Backcountry Fleet Maintenance Log</h3>
            <p className="text-xs text-emerald-200 mt-1">Simulate rigorous mechanical and oil diagnostic flushes for your premium 4WD units.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metrics.vans.map(v => (
              <div key={v.id} className="bg-emerald-950 border border-emerald-900 p-4 rounded-2xl flex justify-between items-center gap-4">
                <div className="space-y-1.5 font-mono text-xs">
                  <h4 className="font-sans font-bold text-sm text-white">{v.name}</h4>
                  <div className="flex gap-4 text-emerald-300 text-[10px]">
                    <span>MILEAGE: {v.mileage} mi</span>
                    <span>TEMP: {v.engineTemp}</span>
                    <span>TIRES: {v.tirePressure}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-emerald-400">STATUS:</span>
                    <span className={`text-[10px] font-bold uppercase ${v.status === "Ready" ? "text-emerald-400" : "text-orange-400 animate-pulse"}`}>
                      {v.status}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleServiceRig(v.id)}
                  disabled={v.status === "Ready"}
                  className={`px-3 py-2 rounded-xl text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-all ${
                    v.status === "Ready"
                      ? "bg-emerald-900/20 text-emerald-400/50 cursor-not-allowed border border-emerald-900"
                      : "bg-orange-500 text-emerald-950 hover:bg-amber-400 cursor-pointer"
                  }`}
                >
                  <RefreshCw className={`h-3 w-3 ${v.status !== "Ready" ? "animate-spin" : ""}`} />
                  {v.status === "Ready" ? "Serviced" : "Service Rig"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROMO MANAGER VIEW */}
      {activeAdminTab === "coupons" && (
        <div className="bg-emerald-950/45 border border-emerald-900/60 rounded-3xl p-6 text-left" id="admin-coupons-view">
          <div className="border-b border-emerald-900 pb-3 mb-6 flex justify-between items-center">
            <div>
              <h3 className="font-sans font-bold text-lg text-white">Promo & Voucher Codes</h3>
              <p className="text-xs text-emerald-200 mt-1">Configure special excursion discounts and campaign coupons.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Create Coupon form */}
            <form onSubmit={handleCreateCoupon} className="md:col-span-4 bg-emerald-950 border border-emerald-900 p-5 rounded-2xl space-y-4 text-xs font-sans">
              <h4 className="font-bold text-sm text-white">Create New Coupon</h4>
              
              <div className="space-y-1">
                <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Coupon Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SEASONS99"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-emerald-400 font-mono uppercase text-[9px] font-bold block">Discount Value</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 15% Off Base"
                  value={newCouponDiscount}
                  onChange={(e) => setNewCouponDiscount(e.target.value)}
                  className="w-full bg-emerald-950 border border-emerald-900 rounded-xl p-2.5 text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold uppercase rounded-xl transition-all flex items-center justify-center gap-1"
              >
                <Plus className="h-4 w-4" />
                Add Code
              </button>
            </form>

            {/* Coupons table */}
            <div className="md:col-span-8 overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border-b border-emerald-900/50 text-emerald-400 font-mono">
                    <th className="py-2 text-left">CODE</th>
                    <th className="py-2 text-left">DISCOUNT</th>
                    <th className="py-2 text-left">CAMPAIGN STATUS</th>
                    <th className="py-2 text-right">REDEMPTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/30 text-emerald-100">
                  {coupons.map((c, i) => (
                    <tr key={i} className="hover:bg-emerald-900/10">
                      <td className="py-3 font-mono font-bold text-amber-400">{c.code}</td>
                      <td className="py-3 font-sans font-medium">{c.discount}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${c.active ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-slate-500/20 text-slate-400"}`}>
                          {c.active ? "Active" : "Disabled"}
                        </span>
                      </td>
                      <td className="py-3 font-mono font-bold text-right text-emerald-300">{c.usage} uses</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
