"use client";

import { useState } from "react";
import { 
  Activity, 
  MapPin, 
  AlertTriangle, 
  TrendingUp, 
  Filter, 
  Droplet, 
  Radio, 
  Layers,
  ChevronRight,
  TrendingDown
} from "lucide-react";
import SurveillanceMap from "../../../components/charts/SurveillanceMap";
import { mockThreats, DiseaseThreat } from "../../../lib/mock-data";

export default function SentinelNetworkPage() {
  const [selectedThreat, setSelectedThreat] = useState<DiseaseThreat | null>(null);
  const [filterType, setFilterType] = useState<string>("All");

  const handleSelectThreat = (threat: DiseaseThreat | null) => {
    setSelectedThreat(threat);
  };

  const filteredThreats = mockThreats.filter(t => {
    if (filterType === "All") return true;
    if (filterType === "Critical") return t.riskLevel === "Critical";
    if (filterType === "Warning") return t.riskLevel === "Warning";
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground tracking-tight font-sans">Global Disease Surveillance Node</h2>
          <p className="text-xs text-muted-foreground mt-1.5 leading-normal">
            Analyzing real-time environmental qPCR and genomic sequencing telemetry from decentralized wastewater streams.
          </p>
        </div>
        
        {/* Quick telemetry indicators */}
        <div className="flex flex-wrap gap-2 shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-[9px] font-bold text-foreground font-mono uppercase">
            <Radio className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 animate-pulse" /> Nodes: 124 Active
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-[9px] font-bold text-foreground font-mono uppercase">
            <Droplet className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" /> Flow Rate: Optimal
          </div>
        </div>
      </div>

      {/* Main Grid: Map & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Columns (lg:col-span-8): Interactive Map and filters */}
        <div className="lg:col-span-8 space-y-6">
          {/* Filter Bar */}
          <div className="flex items-center justify-between p-3 rounded-2xl glass bg-white/40 dark:bg-neutral-950/20 border border-black/5 dark:border-white/5 flex-wrap gap-3">
            <div className="flex items-center gap-2 px-1">
              <Filter className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
              <span className="text-xs font-bold text-foreground uppercase tracking-wider">Surveillance Scope</span>
            </div>

            <div className="flex gap-1.5">
              {["All", "Critical", "Warning"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilterType(item)}
                  className={`text-[9px] font-mono font-bold px-3 py-1.5 rounded-xl border uppercase tracking-wider transition-all cursor-pointer ${
                    filterType === item 
                      ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20 shadow-md shadow-cyan-500/5" 
                      : "border-black/5 dark:border-white/5 text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {item} Level
                </button>
              ))}
            </div>
          </div>

          {/* Interactive surveillance SVG map */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] font-mono font-bold uppercase text-muted-foreground px-1">
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> Pathogen Heatmap Overlay
              </span>
              <span>Click dot nodes for details</span>
            </div>
            <SurveillanceMap onSelectThreat={handleSelectThreat} />
          </div>
        </div>

        {/* Right Columns (lg:col-span-4): Outbreak Feed & details */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Outbreak Alerts list */}
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-500 dark:text-cyan-400 animate-pulse" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Monitored Vectors</h3>
            </div>

            <div className="space-y-3">
              {filteredThreats.map((threat) => {
                const isSelected = selectedThreat?.id === threat.id;
                const isCritical = threat.riskLevel === "Critical";
                
                return (
                  <div
                    key={threat.id}
                    onClick={() => handleSelectThreat(isSelected ? null : threat)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2.5 ${
                      isSelected 
                        ? "border-cyan-500/20 bg-cyan-500/5 dark:bg-cyan-950/15" 
                        : "border-black/5 dark:border-white/5 bg-black/5 hover:border-cyan-500/10 dark:hover:border-cyan-500/10"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-foreground leading-tight">{threat.pathogen}</h4>
                        <span className="text-[9px] font-mono text-muted-foreground/60 uppercase font-semibold">
                          {threat.type}
                        </span>
                      </div>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded font-mono font-bold uppercase ${
                        isCritical 
                          ? "bg-red-500/10 text-red-500 border border-red-500/20" 
                          : "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                      }`}>
                        {threat.riskLevel}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[9px] font-mono font-semibold uppercase border-t border-black/5 dark:border-white/5 pt-2.5">
                      <span className="text-muted-foreground/60 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" /> Wastewater Load
                      </span>
                      <span className="text-foreground font-bold">{threat.wastewaterLevel} copies/ml</span>
                    </div>

                    {isSelected && (
                      <div className="text-[10px] text-muted-foreground border-t border-black/5 dark:border-white/5 pt-2.5 space-y-1.5 font-mono">
                        <div className="flex justify-between">
                          <span>Reported Cases:</span>
                          <span className="text-foreground font-bold">{threat.casesCount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Outbreak Trend:</span>
                          <span className="font-bold flex items-center gap-0.5">
                            {threat.trend === "up" ? (
                              <span className="text-red-500 flex items-center gap-0.5">
                                <TrendingUp className="w-3.5 h-3.5" /> Spiking
                              </span>
                            ) : (
                              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                                <TrendingDown className="w-3.5 h-3.5" /> Declining
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Environmental Action Panel */}
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 bg-gradient-to-tr from-cyan-950/10 to-transparent space-y-3">
            <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
              <AlertTriangle className="w-4 h-4 animate-pulse" />
              <h4 className="text-[9px] font-bold uppercase tracking-wider font-mono">Containment Actions</h4>
            </div>
            <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
              If local municipal nodes trigger active sequencing alarms, Codex Shield will automatically prompt local nodes to request ZK verification tests, stabilizing transmissions.
            </p>
            <button className="w-full py-2 bg-cyan-400 hover:bg-cyan-500 text-black text-[9px] uppercase font-bold tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer btn-premium border-cyan-400/20">
              Contribute Surveillance CPU <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
