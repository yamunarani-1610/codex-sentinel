"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockThreats, DiseaseThreat } from "../../lib/mock-data";
import { Activity, ShieldAlert, TrendingUp, TrendingDown, RefreshCw } from "lucide-react";

interface SurveillanceMapProps {
  onSelectThreat?: (threat: DiseaseThreat | null) => void;
}

export default function SurveillanceMap({ onSelectThreat }: SurveillanceMapProps) {
  const [selectedThreat, setSelectedThreat] = useState<DiseaseThreat | null>(null);
  const [hoveredThreat, setHoveredThreat] = useState<DiseaseThreat | null>(null);

  // Grid dimensions
  const rows = 12;
  const cols = 22;

  const handleThreatClick = (threat: DiseaseThreat) => {
    const newVal = selectedThreat?.id === threat.id ? null : threat;
    setSelectedThreat(newVal);
    if (onSelectThreat) {
      onSelectThreat(newVal);
    }
  };

  return (
    <div className="relative w-full aspect-[2/1] rounded-2xl glass overflow-hidden border border-white/5 bg-black/40">
      {/* Dynamic Background Grid Mesh */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Cyber Grid Dot Matrix */}
      <svg className="absolute inset-0 w-full h-full text-neutral-800/30 dark:text-neutral-700/20" viewBox="0 0 440 240">
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            const x = 20 + c * 20;
            const y = 10 + r * 20;
            // Introduce subtle pseudo-random map shape highlights (opacity differences to simulate continents/borders)
            const mapShape =
              (r > 2 && r < 9 && c > 3 && c < 18) ||
              (r >= 9 && c > 5 && c < 12) ||
              (r <= 2 && c > 8 && c < 15);
            return (
              <circle
                key={`${r}-${c}`}
                cx={x}
                cy={y}
                r={1}
                className={mapShape ? "text-neutral-400/25 dark:text-neutral-500/15" : "text-neutral-900/10 dark:text-neutral-800/5"}
                fill="currentColor"
              />
            );
          })
        )}

        {/* Threat Node Highlights */}
        {mockThreats.map((threat) => {
          // Normalize coordinates (coordinates in mockThreats are 0-100)
          const cx = (threat.coordinates.x / 100) * 440;
          const cy = (threat.coordinates.y / 100) * 240;

          const isCritical = threat.riskLevel === "Critical";
          const isWarning = threat.riskLevel === "Warning";
          
          let pulseColor = "rgba(6, 182, 212, 0.4)"; // Cyan
          let solidColor = "rgb(6, 182, 212)";
          if (isCritical) {
            pulseColor = "rgba(239, 68, 68, 0.4)"; // Red
            solidColor = "rgb(239, 68, 68)";
          } else if (isWarning) {
            pulseColor = "rgba(245, 158, 11, 0.4)"; // Orange
            solidColor = "rgb(245, 158, 11)";
          }

          const isHovered = hoveredThreat?.id === threat.id;
          const isSelected = selectedThreat?.id === threat.id;

          return (
            <g key={threat.id} className="cursor-pointer" onClick={() => handleThreatClick(threat)}>
              {/* Outer Pulsing Wave */}
              <circle cx={cx} cy={cy} r={isSelected || isHovered ? 24 : 12} fill="transparent" stroke={pulseColor} strokeWidth={1}>
                <animate attributeName="r" values={`${isSelected || isHovered ? 12 : 6};${isSelected || isHovered ? 36 : 18};${isSelected || isHovered ? 12 : 6}`} dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0.1;0.8" dur="2.5s" repeatCount="indefinite" />
              </circle>

              {/* Inner threat ring */}
              <motion.circle
                cx={cx}
                cy={cy}
                r={isSelected ? 8 : 4.5}
                fill={solidColor}
                animate={{
                  scale: isHovered || isSelected ? 1.5 : 1
                }}
                className="shadow-lg shadow-black"
                onMouseEnter={() => setHoveredThreat(threat)}
                onMouseLeave={() => setHoveredThreat(null)}
              />
            </g>
          );
        })}
      </svg>

      {/* Map Hud Control overlays */}
      <div className="absolute top-4 left-4 pointer-events-none">
        <div className="glass p-2.5 rounded-lg border border-white/10 flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-[11px] font-mono font-medium tracking-tight text-white">
            Wastewater Node Network: ONLINE
          </span>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 text-[10px] font-mono text-muted-foreground flex items-center gap-4 pointer-events-none">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Critical</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> Warning</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-500" /> Surveillance Node</span>
      </div>

      {/* Floating detail popover on Hover or Click */}
      <AnimatePresence>
        {(hoveredThreat || selectedThreat) && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 glass p-4 rounded-xl border border-white/10 shadow-2xl flex flex-col gap-3"
          >
            {(() => {
              const displayThreat = hoveredThreat || selectedThreat;
              if (!displayThreat) return null;
              
              const isCritical = displayThreat.riskLevel === "Critical";
              const isWarning = displayThreat.riskLevel === "Warning";
              const levelColor = isCritical
                ? "text-red-500 bg-red-500/10 border-red-500/20"
                : isWarning
                ? "text-amber-500 bg-amber-500/10 border-amber-500/20"
                : "text-cyan-500 bg-cyan-500/10 border-cyan-500/20";

              return (
                <>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-white tracking-tight leading-none">
                        {displayThreat.pathogen}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-1 font-mono">
                        {displayThreat.type}
                      </p>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${levelColor}`}>
                      {displayThreat.riskLevel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs py-1.5 border-y border-white/5 font-mono">
                    <div>
                      <span className="text-muted-foreground text-[10px]">Wastewater Load</span>
                      <p className="text-white font-semibold mt-0.5">
                        {displayThreat.wastewaterLevel} copies/ml
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground text-[10px]">Trend Profile</span>
                      <p className="text-white font-semibold mt-0.5 flex items-center gap-1">
                        {displayThreat.trend === "up" ? (
                          <>
                            <TrendingUp className="w-3.5 h-3.5 text-red-500" />
                            <span className="text-red-500">Spiking</span>
                          </>
                        ) : displayThreat.trend === "down" ? (
                          <>
                            <TrendingDown className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-500">Declining</span>
                          </>
                        ) : (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 text-cyan-500 animate-spin-slow" />
                            <span className="text-cyan-500">Stable</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground">Estimated regional cases:</span>
                    <span className="text-white font-mono font-bold">
                      {displayThreat.casesCount.toLocaleString()}
                    </span>
                  </div>
                  {selectedThreat?.id === displayThreat.id && (
                    <p className="text-[9px] text-primary font-mono text-center pt-1 border-t border-white/5 animate-pulse">
                      Click map background to deselect node
                    </p>
                  )}
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
