"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  mockAlertsFeed 
} from "../../../lib/mock-data";
import { 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Settings, 
  Radio, 
  MapPin, 
  Smartphone,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

export default function CommunityAlertsPage() {
  const [alerts] = useState(mockAlertsFeed);
  const [activeTab, setActiveTab] = useState<"all" | "Critical" | "Warning" | "Informative">("all");
  
  // Geofencing states
  const [geoSector, setGeoSector] = useState("Sector 4 (Boston)");
  const [triggerLevel, setTriggerLevel] = useState(40); // ppm wastewater
  const [channels, setChannels] = useState({
    push: true,
    zkp: true,
    sms: false
  });
  const [showConfigSuccess, setShowConfigSuccess] = useState(false);

  const filteredAlerts = alerts.filter(a => {
    if (activeTab === "all") return true;
    return a.level === activeTab;
  });

  const handleSaveBoundary = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfigSuccess(true);
    setTimeout(() => setShowConfigSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Active Surveillance & Biosafety Alerts</h2>
        <p className="text-xs text-muted-foreground mt-1.5 leading-normal">
          Monitor regional pathogen alarms triggered by municipal surveillance wastewater grids and sequence logs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Columns: Alerts Feed (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Tabs */}
          <div className="flex gap-1.5 border-b border-black/5 dark:border-white/5 pb-2.5 overflow-x-auto scrollbar-none select-none">
            {["all", "Critical", "Warning", "Informative"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`text-[9px] font-mono px-3.5 py-1.5 rounded-xl border font-bold uppercase transition-all shrink-0 cursor-pointer ${
                  activeTab === tab 
                    ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20 shadow-md shadow-cyan-500/5" 
                    : "border-black/5 dark:border-white/5 text-muted-foreground/80 hover:text-foreground hover:bg-white/5"
                }`}
              >
                {tab} Feed
              </button>
            ))}
          </div>

          {/* Feed List */}
          <div className="space-y-3">
            {filteredAlerts.map((alert) => {
              const isCritical = alert.level === "Critical";
              const isWarning = alert.level === "Warning";

              return (
                <div
                  key={alert.id}
                  className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-white/5 dark:bg-white/5 flex gap-4 transition-all hover:border-cyan-500/10 dark:hover:border-cyan-500/10"
                >
                  {/* Color coded icon */}
                  <span className={`p-2.5 rounded-xl self-start shrink-0 border ${
                    isCritical 
                      ? "bg-red-500/10 text-red-500 border-red-500/20" 
                      : isWarning 
                      ? "bg-amber-500/10 text-amber-500 border-amber-500/20" 
                      : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20"
                  }`}>
                    {isCritical ? (
                      <ShieldAlert className="w-5 h-5" />
                    ) : isWarning ? (
                      <AlertTriangle className="w-5 h-5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5" />
                    )}
                  </span>

                  <div className="space-y-2 flex-1">
                    <div className="flex justify-between items-center text-[9px] font-mono font-bold uppercase">
                      <span className={`${
                        isCritical ? "text-red-500" : isWarning ? "text-amber-500" : "text-cyan-600 dark:text-cyan-400"
                      }`}>
                        {alert.level} Risk Indicator
                      </span>
                      <span className="text-muted-foreground/60">{alert.date}</span>
                    </div>

                    <h4 className="text-xs font-bold text-foreground leading-tight">{alert.title}</h4>
                    <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">{alert.description}</p>
                    
                    <div className="flex items-center gap-1.5 pt-1.5 text-[9px] font-mono font-semibold uppercase text-muted-foreground/60 border-t border-black/5 dark:border-white/5">
                      <MapPin className="w-3.5 h-3.5 text-cyan-450 dark:text-cyan-400" />
                      <span>Zone: {alert.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Columns: Geo-Fencing Boundary Configuration (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Geo-Fenced Alerts Boundary</h3>
            </div>

            <p className="text-[10px] text-muted-foreground/60 leading-relaxed font-mono uppercase">
              Designate a containment sector to listen for wastewater PCR spikes. You will be alerted via anonymous push notifications.
            </p>

            <form onSubmit={handleSaveBoundary} className="space-y-4 font-mono text-[10px]">
              {/* Sector selector */}
              <div className="space-y-1.5">
                <label className="text-[8px] uppercase text-muted-foreground/60 font-bold">Monitoring Zone</label>
                <select
                  value={geoSector}
                  onChange={(e) => setGeoSector(e.target.value)}
                  className="w-full bg-white/40 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-2.5 text-xs text-foreground focus:outline-none focus:border-cyan-400"
                >
                  <option value="Sector 4 (Boston)">Sector 4 (Boston Metro Area)</option>
                  <option value="Miami Dade">Miami Dade (Zone C)</option>
                  <option value="Chicago Central">Chicago Central Hub</option>
                  <option value="Pacific Northwest">Pacific NW Sector 12</option>
                </select>
              </div>

              {/* Slider for Wastewater Trigger Threshold */}
              <div className="space-y-2">
                <div className="flex justify-between text-[8px] uppercase text-muted-foreground/60 font-bold">
                  <span>qPCR Concentration Trigger</span>
                  <span className="text-cyan-600 dark:text-cyan-400">{triggerLevel} copies/ml</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={triggerLevel}
                  onChange={(e) => setTriggerLevel(Number(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="text-[8px] text-muted-foreground/60 leading-normal block">
                  Alerts will trigger if local sewage reads exceed this index.
                </span>
              </div>

              {/* Notification channels */}
              <div className="space-y-2.5 border-t border-black/5 dark:border-white/5 pt-3">
                <span className="text-[8px] uppercase text-muted-foreground/60 font-bold block">Communication Protocol</span>
                
                <div className="space-y-2">
                  <label className="flex items-center justify-between text-[10px] text-foreground cursor-pointer select-none">
                    <span className="flex items-center gap-2"><Smartphone className="w-3.5 h-3.5 text-cyan-400" /> Push Notification</span>
                    <input
                      type="checkbox"
                      checked={channels.push}
                      onChange={(e) => setChannels({ ...channels, push: e.target.checked })}
                      className="rounded bg-black border-white/10 text-cyan-400 focus:ring-0 w-3.5 h-3.5 cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between text-[10px] text-foreground cursor-pointer select-none">
                    <span className="flex items-center gap-2"><Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> Cryptographic ZKP broadcast</span>
                    <input
                      type="checkbox"
                      checked={channels.zkp}
                      onChange={(e) => setChannels({ ...channels, zkp: e.target.checked })}
                      className="rounded bg-black border-white/10 text-cyan-400 focus:ring-0 w-3.5 h-3.5 cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Success Notification */}
              <AnimatePresence>
                {showConfigSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-950/15 text-[9px] text-emerald-400 flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Boundary parameters locked inside ZK-Keyring.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                className="w-full py-2.5 bg-cyan-400 hover:bg-cyan-500 text-black text-[9px] uppercase font-bold tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer btn-premium border-cyan-400/20"
              >
                Save Geofence Coordinates <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
