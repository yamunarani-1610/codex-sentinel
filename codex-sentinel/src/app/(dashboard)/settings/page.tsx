"use client";

import { useState } from "react";
import { 
  KeyRound, 
  Trash2, 
  ShieldCheck, 
  Save,
  Cpu
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SettingsPage() {
  // Toggle states
  const [zkpInfluenza, setZkpInfluenza] = useState(true);
  const [zkpVaccine, setZkpVaccine] = useState(false);
  const [zkpRegion, setZkpRegion] = useState(true);

  // Retention
  const [retentionDays, setRetentionDays] = useState("30");
  const [cpuStake, setCpuStake] = useState(25); // percentage of CPU stake allocated to local nodes
  
  const [showSaved, setShowSaved] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Security & Node Settings</h2>
        <p className="text-xs text-muted-foreground mt-1.5 leading-normal">
          Adjust cryptographic sharing controls, automated data expiration schedules, and node telemetry settings.
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        
        {/* Section 1: ZKP Claims Toggles */}
        <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Zero-Knowledge Sharing Scope</h3>
          </div>
          <p className="text-[10px] text-muted-foreground/60 leading-relaxed font-mono uppercase">
            Configure what verification assertions you allow external nodes (airports, venues, hospitals) to request from your local database.
          </p>

          <div className="space-y-3 font-mono text-[9px] font-semibold">
            {/* Toggle 1 */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5 cursor-pointer hover:border-cyan-500/10 transition-colors">
              <div className="space-y-1.5 pr-4">
                <span className="text-foreground font-bold block text-[10px]">ASSERT INFLUENZA/SARS COV-3 NEGATIVE</span>
                <span className="text-muted-foreground/60 block leading-relaxed text-[9px]">
                  Allows scanners to request binary yes/no proof of diagnostic tests within 72 hours.
                </span>
              </div>
              <input
                type="checkbox"
                checked={zkpInfluenza}
                onChange={(e) => setZkpInfluenza(e.target.checked)}
                className="rounded bg-black border-white/10 text-cyan-400 focus:ring-0 w-4.5 h-4.5 cursor-pointer shrink-0"
              />
            </label>

            {/* Toggle 2 */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5 cursor-pointer hover:border-cyan-500/10 transition-colors">
              <div className="space-y-1.5 pr-4">
                <span className="text-foreground font-bold block text-[10px]">ASSERT VACCINE HISTORY STATUS</span>
                <span className="text-muted-foreground/60 block leading-relaxed text-[9px]">
                  Proves your historical vaccination dosages match regional biosafety protocols.
                </span>
              </div>
              <input
                type="checkbox"
                checked={zkpVaccine}
                onChange={(e) => setZkpVaccine(e.target.checked)}
                className="rounded bg-black border-white/10 text-cyan-400 focus:ring-0 w-4.5 h-4.5 cursor-pointer shrink-0"
              />
            </label>

            {/* Toggle 3 */}
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5 cursor-pointer hover:border-cyan-500/10 transition-colors">
              <div className="space-y-1.5 pr-4">
                <span className="text-foreground font-bold block text-[10px]">ANONYMOUS MUNICIPAL TELEMETRY</span>
                <span className="text-muted-foreground/60 block leading-relaxed text-[9px]">
                  Exposes approximate postal region code to local wastewater network prediction modeling.
                </span>
              </div>
              <input
                type="checkbox"
                checked={zkpRegion}
                onChange={(e) => setZkpRegion(e.target.checked)}
                className="rounded bg-black border-white/10 text-cyan-400 focus:ring-0 w-4.5 h-4.5 cursor-pointer shrink-0"
              />
            </label>
          </div>
        </div>

        {/* Section 2: Data Retention & Resource Allocation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Data Retention */}
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
            <div className="flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-red-500" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Data Retention Limits</h3>
            </div>
            <p className="text-[10px] text-muted-foreground/60 leading-relaxed font-mono uppercase">
              Specify how long diagnostic logs and biomarker scans persist inside your local vault before auto-pruning.
            </p>

            <div className="space-y-3 font-mono text-[9px] font-semibold">
              <div className="space-y-1.5">
                <label className="text-muted-foreground/60 uppercase font-bold text-[8px]">Pruning Schedule</label>
                <select
                  value={retentionDays}
                  onChange={(e) => setRetentionDays(e.target.value)}
                  className="w-full bg-white/40 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl p-2.5 text-xs text-foreground focus:outline-none focus:border-cyan-400"
                >
                  <option value="7">Prune after 7 days</option>
                  <option value="30">Prune after 30 days (Recommended)</option>
                  <option value="90">Prune after 90 days</option>
                  <option value="never">Retain records indefinitely</option>
                </select>
              </div>
            </div>
          </div>

          {/* Node resource staking (CPU allocation) */}
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Node Compute Allocation</h3>
            </div>
            <p className="text-[10px] text-muted-foreground/60 leading-relaxed font-mono uppercase">
              Allocate local browser threads to compute Zero-Knowledge parameters for municipal outbreaks.
            </p>

            <div className="space-y-3.5 font-mono text-[9px] font-semibold">
              <div className="flex justify-between text-muted-foreground/60 uppercase font-bold">
                <span>CPU Stake Percentage</span>
                <span className="text-indigo-600 dark:text-indigo-400">{cpuStake}% Capacity</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={cpuStake}
                onChange={(e) => setCpuStake(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <span className="text-[8px] text-muted-foreground/60 leading-normal block">
                Higher allocation yields faster ZKP generation times and boosts reward yields.
              </span>
            </div>
          </div>
        </div>

        {/* Save button and alerts */}
        <div className="flex items-center justify-between border-t border-black/5 dark:border-white/5 pt-4">
          <AnimatePresence>
            {showSaved && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="p-2.5 rounded-xl border border-emerald-500/20 bg-emerald-950/15 text-[9px] font-mono text-emerald-400 flex items-center gap-1.5 font-bold uppercase"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Configuration changes securely compiled.</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-500 text-black text-[9px] uppercase font-bold tracking-wider rounded-xl transition-all flex items-center gap-1.5 shadow-lg shadow-cyan-500/10 ml-auto cursor-pointer btn-premium border-cyan-400/20"
          >
            <Save className="w-4 h-4" /> Save Local Parameters
          </button>
        </div>

      </form>
    </div>
  );
}
