"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  mockAchievements, 
  Achievement 
} from "../../../lib/mock-data";
import { 
  Award, 
  ShieldCheck, 
  Activity, 
  Droplet, 
  Globe, 
  Zap, 
  HelpCircle,
  Coins,
  Lock,
  CheckCircle2
} from "lucide-react";
import ProgressRing from "../../../components/charts/ProgressRing";

export default function TrustScorePage() {
  const [hoveredBadge, setHoveredBadge] = useState<Achievement | null>(null);

  // Dynamic SVG icons mapping
  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case "ShieldCheck": return <ShieldCheck className={className} />;
      case "Droplet": return <Droplet className={className} />;
      case "Activity": return <Activity className={className} />;
      case "Zap": return <Zap className={className} />;
      case "Globe": return <Globe className={className} />;
      default: return <Award className={className} />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Sentinel Trust rating</h2>
        <p className="text-xs text-muted-foreground mt-1.5 leading-normal">
          Participate in anonymous disease surveillance, verify health passes, and unlock cryptographic nodes to earn reputation coefficients.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Progress Ring & Stats (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-6 rounded-3xl border border-black/5 dark:border-white/5 flex flex-col items-center justify-between text-center gap-6">
            <div className="space-y-1">
              <span className="text-[9px] font-mono uppercase text-indigo-600 dark:text-indigo-400 font-bold">Reputation Status</span>
              <h3 className="text-sm font-bold text-foreground tracking-tight">Elite Contributor Level 4</h3>
            </div>

            {/* Circular Ring */}
            <div className="relative flex items-center justify-center">
              <ProgressRing value={84} size={150} strokeWidth={10} color="rgb(99, 102, 241)" showText={false} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold font-mono text-foreground leading-none text-glow-indigo">840</span>
                <span className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-bold mt-1.5">Trust XP</span>
              </div>
            </div>

            {/* Level progression helper */}
            <div className="w-full space-y-2.5">
              <div className="flex justify-between text-[9px] font-mono text-muted-foreground/60 font-bold uppercase">
                <span>Milestone: Level 5</span>
                <span>840 / 1,000 XP</span>
              </div>
              <div className="w-full h-1.5 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500 rounded-full" style={{ width: "84%" }} />
              </div>
              <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
                Earn 160 XP to reach the next tier and unlock Zero-Knowledge delegation proofs.
              </p>
            </div>
          </div>

          {/* Gamified Rewards */}
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-3">
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Surveillance Node Rewards</h4>
            </div>
            <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
              Your diagnostic contributions allocate validator stakes. Redeem earned reputation credits to cover future laboratory PCR sequencing panel costs.
            </p>
            <div className="flex justify-between items-center bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5 p-3 rounded-2xl text-[10px] font-mono">
              <span className="text-muted-foreground">Redeemable Balance:</span>
              <span className="text-foreground font-bold text-xs flex items-center gap-1.5">
                4.20 SENTINEL
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Achievements Grid (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Decentralized Achievements</h3>
            </div>
            <span className="text-[9px] font-mono font-bold text-muted-foreground/60 uppercase">3 of 5 Unlocked</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mockAchievements.map((badge) => {
              const isUnlocked = !!badge.unlockedAt;
              
              return (
                <div
                  key={badge.id}
                  onMouseEnter={() => setHoveredBadge(badge)}
                  onMouseLeave={() => setHoveredBadge(null)}
                  className={`p-4 rounded-2xl border transition-all relative overflow-hidden flex flex-col gap-3 group select-none ${
                    isUnlocked 
                      ? "border-black/5 dark:border-white/5 bg-white/40 dark:bg-white/5 hover:border-cyan-500/15" 
                      : "border-black/5 dark:border-white/5 bg-black/20 opacity-60"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`p-2 rounded-xl border ${
                      isUnlocked 
                        ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20" 
                        : "bg-white/5 text-muted-foreground border border-white/5"
                    }`}>
                      {isUnlocked ? renderIcon(badge.iconName, "w-5 h-5") : <Lock className="w-5 h-5" />}
                    </span>

                    <span className="text-[8px] font-mono px-2 py-0.5 rounded-lg bg-white/5 text-muted-foreground uppercase font-bold">
                      +{badge.xpValue} XP
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-foreground group-hover:text-cyan-400 transition-colors">
                      {badge.title}
                    </h4>
                    <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
                      {badge.description}
                    </p>
                  </div>

                  {isUnlocked && (
                    <div className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 border-t border-black/5 dark:border-white/5 pt-2.5 flex items-center gap-1.5 font-bold uppercase">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked {badge.unlockedAt}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Achievement Details Detail panel */}
          <AnimatePresence>
            {hoveredBadge && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-3.5 rounded-xl border border-indigo-500/10 bg-indigo-950/10 text-[9px] font-mono text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5"
              >
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>Achievement ID: {hoveredBadge.id} Category: {hoveredBadge.category}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
