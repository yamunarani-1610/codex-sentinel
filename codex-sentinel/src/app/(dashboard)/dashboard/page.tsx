"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Activity, 
  QrCode, 
  ShieldCheck, 
  AlertTriangle, 
  TrendingUp, 
  Calendar, 
  ArrowRight, 
  Sparkles,
  Award
} from "lucide-react";
import ProgressRing from "../../../components/charts/ProgressRing";
import PathogenChart from "../../../components/charts/PathogenChart";
import { mockInsights, mockAlertsFeed } from "../../../lib/mock-data";

export default function DashboardPage() {
  const chartData = [
    { label: "07/13", value: 32 },
    { label: "07/14", value: 45 },
    { label: "07/15", value: 41 },
    { label: "07/16", value: 58 },
    { label: "07/17", value: 72 },
    { label: "07/18", value: 84 },
    { label: "07/19", value: 80 }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 sm:space-y-8"
    >
      {/* Welcome Banner */}
      <motion.div 
        variants={itemVariants} 
        className="relative overflow-hidden rounded-3xl glass border border-black/5 dark:border-white/5 p-6 sm:p-8 bg-gradient-to-r from-cyan-950/20 via-indigo-950/10 to-transparent"
      >
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 rounded-full bg-cyan-500/10 glow-orb pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-[10px] font-mono tracking-wider uppercase font-semibold">
            <Sparkles className="w-3 h-3 animate-pulse" /> System Diagnostics Ready
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
            Health Integrity: Optimal
          </h2>
          <p className="text-xs text-muted-foreground/80 leading-relaxed max-w-xl">
            Your personal digital passport is synchronized with regional node sentinel updates. Local surveillance networks report active wastewater sequencing profiles for Sector 4.
          </p>
        </div>
      </motion.div>

      {/* KPI Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Genomic Integrity */}
        <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-cyan-500/20 dark:hover:border-cyan-500/20 hover:border-cyan-600/15 transition-all flex items-center justify-between group">
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-muted-foreground/60 uppercase font-semibold tracking-wider">Genomic Integrity</span>
            <p className="text-2xl font-bold text-foreground tracking-tight">99.4%</p>
            <span className="text-[9px] font-mono text-emerald-650 dark:text-emerald-400 flex items-center gap-1 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Zero mutations detected
            </span>
          </div>
          <ProgressRing value={99.4} size={54} strokeWidth={4} color="rgb(34, 197, 94)" showText={false} />
        </div>

        {/* Card 2: Pathogen Threat */}
        <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-cyan-500/20 dark:hover:border-cyan-500/20 hover:border-cyan-600/15 transition-all flex items-center justify-between group">
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-muted-foreground/60 uppercase font-semibold tracking-wider">Pathogen Threat Level</span>
            <p className="text-2xl font-bold text-amber-500 tracking-tight">Warning</p>
            <span className="text-[9px] font-mono text-amber-500 flex items-center gap-1 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 animate-pulse" /> H5N1 wastewater spike
            </span>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 group-hover:scale-105 transition-transform">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        {/* Card 3: Active Antibodies */}
        <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-cyan-500/20 dark:hover:border-cyan-500/20 hover:border-cyan-600/15 transition-all flex items-center justify-between group">
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-muted-foreground/60 uppercase font-semibold tracking-wider">Active Protections</span>
            <p className="text-2xl font-bold text-foreground tracking-tight">3 / 5</p>
            <span className="text-[9px] font-mono text-cyan-600 dark:text-cyan-400 flex items-center gap-1 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" /> Immunity persistence high
            </span>
          </div>
          <ProgressRing value={60} size={54} strokeWidth={4} color="rgb(6, 182, 212)" showText={false} />
        </div>

        {/* Card 4: Contributor Tier */}
        <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-cyan-500/20 dark:hover:border-cyan-500/20 hover:border-cyan-600/15 transition-all flex items-center justify-between group">
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-muted-foreground/60 uppercase font-semibold tracking-wider">Sentinel Contributor</span>
            <p className="text-2xl font-bold text-foreground tracking-tight">Elite Node</p>
            <span className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 flex items-center gap-1 font-semibold">
              <Award className="w-3.5 h-3.5" /> 840 XP earned
            </span>
          </div>
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5" />
          </div>
        </div>
      </motion.div>

      {/* Main Analytics + Side Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        
        {/* Left 2 Columns: Pathogen Trend & AI Insights */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pathogen Concentration chart */}
          <motion.div variants={itemVariants} className="glass bg-white/40 dark:bg-neutral-950/20 p-6 rounded-3xl border border-black/5 dark:border-white/5 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Pathogen Surveillance Wave</h3>
                <p className="text-[10px] text-muted-foreground/60 font-mono mt-1 uppercase">
                  Sector 4 Wastewater H5N1 concentration copies/mL
                </p>
              </div>
              <div className="flex gap-2">
                <span className="text-[9px] font-mono bg-red-500/10 text-red-500 px-2 py-0.5 rounded border border-red-500/20 font-semibold uppercase">Critical Trend</span>
              </div>
            </div>
            <PathogenChart data={chartData} height={180} lineColor="rgb(239, 68, 68)" yMax={100} />
          </motion.div>

          {/* AI Insights Card */}
          <motion.div variants={itemVariants} className="glass bg-white/40 dark:bg-neutral-950/20 p-6 rounded-3xl border border-black/5 dark:border-white/5 space-y-5">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4.5 h-4.5 text-cyan-400" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Diagnostic AI Insights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockInsights.slice(0, 2).map((item) => (
                <div key={item.id} className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 space-y-2.5 hover:border-cyan-500/25 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono uppercase text-muted-foreground/60 font-bold tracking-wider">{item.category}</span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-cyan-400/10 text-cyan-600 dark:text-cyan-400 font-bold border border-cyan-500/20">
                      Impact: {item.impactScore}%
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-foreground leading-tight">{item.title}</h4>
                  <p className="text-[10px] text-muted-foreground/75 leading-relaxed font-mono">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right 1 Column: Mini Passport QR Preview & Live Alerts Feed */}
        <div className="space-y-6">
          {/* Mini Health Passport Card */}
          <motion.div 
            variants={itemVariants} 
            className="relative overflow-hidden rounded-3xl glass bg-gradient-to-b from-indigo-950/10 via-black/20 to-black/40 p-6 border border-black/5 dark:border-white/5 flex flex-col gap-5 text-center items-center justify-between"
          >
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-indigo-500/10 glow-orb pointer-events-none" />
            
            <div className="w-full flex justify-between items-center text-left">
              <div>
                <span className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 leading-none font-bold uppercase tracking-wider">HEALTH IDENTITY CARD</span>
                <h4 className="text-xs font-extrabold text-foreground mt-1.5 leading-none">CODEX SHIELD PASS</h4>
              </div>
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>

            {/* QR Scanner visual layout */}
            <div className="w-32 h-32 relative flex items-center justify-center p-2.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white mt-1 shadow-lg shadow-black/10">
              {/* QR Pattern visual placeholder */}
              <div className="w-full h-full bg-[radial-gradient(#0c4a6e_2px,transparent_2px)] [background-size:8px_8px] opacity-90 relative">
                {/* Simulated corners for scan */}
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-indigo-950" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-indigo-950" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-indigo-950" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-indigo-950" />
                {/* Center scan core */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-indigo-950 rounded-lg flex items-center justify-center text-cyan-400 text-[10px] font-extrabold">
                  ZK
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-bold text-foreground font-mono tracking-wider">STATUS: VERIFIED NEGATIVE</p>
              <p className="text-[9px] text-muted-foreground/60 font-mono font-semibold uppercase">Expires: 2026-07-23 (3 days remaining)</p>
            </div>

            <Link href="/passport" className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-[10px] text-foreground font-semibold transition-all inline-flex items-center justify-center gap-1.5 hover-glow">
              Configure Passport <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Quick Alerts Feed */}
          <motion.div variants={itemVariants} className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-red-500 animate-pulse" />
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Active Alerts</h3>
              </div>
              <Link href="/alerts" className="text-[10px] text-cyan-600 dark:text-cyan-400 hover:underline font-mono uppercase font-bold">View all</Link>
            </div>
            
            <div className="space-y-3">
              {mockAlertsFeed.slice(0, 2).map((alert) => (
                <div key={alert.id} className="p-3.5 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                  <div className="flex justify-between items-center text-[9px] font-mono font-bold uppercase">
                    <span className={`${alert.level === "Critical" ? "text-red-500" : "text-amber-500"}`}>
                      {alert.level}
                    </span>
                    <span className="text-muted-foreground/60">{alert.date}</span>
                  </div>
                  <h4 className="text-xs font-bold text-foreground leading-tight">{alert.title}</h4>
                  <p className="text-[10px] text-muted-foreground/75 leading-relaxed font-mono">{alert.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>

      {/* Grid of Quick Action Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
        <Link href="/book-test" className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-cyan-500/20 dark:hover:border-cyan-500/20 hover:border-cyan-600/15 transition-all flex flex-col gap-2 group hover:shadow-lg">
          <Calendar className="w-5 h-5 text-cyan-400 group-hover:scale-105 transition-transform" />
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider group-hover:text-cyan-400 transition-colors flex items-center gap-1.5">
            Book Molecular Screen <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </h4>
          <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
            Schedule a targeted multiplex test panel. Anonymous registration is completed with a cryptographic keypair.
          </p>
        </Link>

        <Link href="/sentinel" className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-indigo-500/20 dark:hover:border-indigo-500/20 hover:border-indigo-600/15 transition-all flex flex-col gap-2 group hover:shadow-lg">
          <Activity className="w-5 h-5 text-indigo-400 group-hover:scale-105 transition-transform" />
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider group-hover:text-indigo-400 transition-colors flex items-center gap-1.5">
            Epidemiological Map <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </h4>
          <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
            Examine regional surveillance telemetry dashboards, wastewater indices, and pathogen propagation alerts.
          </p>
        </Link>

        <Link href="/trust" className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-emerald-500/20 dark:hover:border-emerald-500/20 hover:border-emerald-600/15 transition-all flex flex-col gap-2 group hover:shadow-lg">
          <Award className="w-5 h-5 text-emerald-400 group-hover:scale-105 transition-transform" />
          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
            Gamified Reputation <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </h4>
          <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
            Increase your trust coefficient. Complete verification events, support local nodes, and receive rewards.
          </p>
        </Link>
      </motion.div>
    </motion.div>
  );
}
