"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, 
  ArrowRight, 
  Sparkles, 
  KeyRound, 
  Activity, 
  Cpu, 
  Fingerprint, 
  Database,
  Layers,
  ChevronRight,
  TrendingUp,
  Award,
  Zap,
  Globe
} from "lucide-react";

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<"sample" | "sequence" | "split">("sample");

  const stepsInfo = {
    sample: {
      title: "1. Secure Sample Barcode",
      desc: "Collect specimen via an oral swab or saliva tube. Register the tube anonymously using a client-side generated keypair seed. Personal name, email, or identity markers are never recorded.",
      tag: "Zero-Knowledge Specimen",
      icon: Fingerprint,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
    },
    sequence: {
      title: "2. Molecular Next-Gen Sequencing",
      desc: "Node diagnostic validators scan the specimen for viral RNA strands (H5N1, SARS-CoV-3, Influenza). Local sequence alignment checks target lineage markers and verify genome mutations.",
      tag: "Genomic Sequencing",
      icon: Layers,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    },
    split: {
      title: "3. Cryptographic Output Split",
      desc: "The molecular result splits into two hashes: A private ZK-Proof Health Passport stored exclusively on your device, and a fully anonymous telemetry payload pushed to the local disease surveillance network.",
      tag: "Cryptographic Ledger",
      icon: KeyRound,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    }
  };

  const activeStep = stepsInfo[activeTab];
  const StepIcon = activeStep.icon;

  return (
    <div className="min-h-screen bg-black text-foreground relative overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-white">
      {/* Background Grids & Orbs */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none z-0" />
      <div className="absolute top-[-200px] left-1/2 transform -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-cyan-500/10 glow-orb pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] right-0 w-[500px] h-[500px] rounded-full bg-indigo-500/10 glow-orb pointer-events-none z-0" />

      {/* Navigation Header */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-white/5 bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/10">
            <ShieldAlert className="w-4.5 h-4.5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-[11px] uppercase tracking-widest text-white leading-none">
              Codex Sentinel
            </span>
            <span className="text-[8px] text-cyan-400 font-mono mt-1 tracking-wider uppercase font-semibold">
              Surveillance Node
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-xs font-bold text-muted-foreground/80 hover:text-white transition-all hidden sm:block font-mono tracking-wider uppercase">
            Launch Hub
          </Link>
          <Link 
            href="/dashboard" 
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold transition-all flex items-center gap-1.5 text-white shadow-lg btn-premium"
          >
            Dashboard <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-16 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-[10px] font-mono tracking-widest uppercase font-semibold"
        >
          <Sparkles className="w-3.5 h-3.5" /> Decentralized Bio-Surveillance Network
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05] max-w-4xl mx-auto"
        >
          One Molecular Test. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400">
            Dual Cryptographic Paths.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xs sm:text-sm text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed"
        >
          Bridge individual diagnostic privacy with global disease surveillance. Automatically assert health verification flags while updating regional wastewater monitoring nodes completely anonymously.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
        >
          <Link
            href="/book-test"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-cyan-400 text-black hover:bg-cyan-500 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/10 btn-premium border-cyan-400/20"
          >
            Book Molecular Screen
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 text-white btn-premium"
          >
            Launch Command Hub
          </Link>
        </motion.div>
      </section>

      {/* Interactive Pathway Simulator */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <div className="glass bg-neutral-950/60 p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6">
          <div className="text-center max-w-md mx-auto space-y-1">
            <h3 className="text-sm font-semibold text-white tracking-tight">Specimen Pathway Simulator</h3>
            <p className="text-[10px] text-muted-foreground/60 leading-relaxed">
              Click the pipeline nodes below to visualize how molecular samples are split into separate secure records.
            </p>
          </div>

          {/* Buttons Navigation */}
          <div className="grid grid-cols-3 gap-3 border-b border-white/5 pb-4">
            {(["sample", "sequence", "split"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3.5 rounded-xl border text-[10px] font-mono uppercase font-bold tracking-wider transition-all cursor-pointer ${
                  activeTab === tab 
                    ? "bg-cyan-400/10 border-cyan-500/20 text-cyan-400 shadow-md shadow-cyan-500/5" 
                    : "border-white/5 text-muted-foreground hover:text-white bg-white/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Panel Display */}
          <div className="min-h-[160px] flex flex-col justify-center bg-black/20 p-5 rounded-2xl border border-white/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className={`p-2 rounded-xl border ${activeStep.color}`}>
                    <StepIcon className="w-5 h-5" />
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-500/20 uppercase font-semibold">
                    {activeStep.tag}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">{activeStep.title}</h4>
                <p className="text-[11px] text-muted-foreground/80 leading-relaxed font-mono">
                  {activeStep.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Tech Breakdown Grid */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24 border-t border-white/5 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Codex Architecture Features</h2>
          <p className="text-xs text-muted-foreground/60 leading-relaxed">
            High-throughput biosurgeons mapping global sewage and physical test sites onto secure client-side ledgers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="glass bg-neutral-950/45 p-6 rounded-2xl border border-white/5 hover:border-cyan-500/20 transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <span className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 inline-block group-hover:scale-105 transition-transform">
                <KeyRound className="w-5 h-5" />
              </span>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-cyan-400 transition-colors">Zero Knowledge Proofs (ZKP)</h3>
              <p className="text-[10px] text-muted-foreground/75 leading-relaxed">
                Generate cryptographic proofs demonstrating health status compliance (Negative Influenza/SARS) without releasing user indexes, DID private keys, or location telemetry.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass bg-neutral-950/45 p-6 rounded-2xl border border-white/5 hover:border-indigo-500/20 transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <span className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 inline-block group-hover:scale-105 transition-transform">
                <Activity className="w-5 h-5" />
              </span>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-indigo-400 transition-colors">Surveillance Wastewater Nodes</h3>
              <p className="text-[10px] text-muted-foreground/75 leading-relaxed">
                Aggregate environmental sequence data from municipal treatment plants. Track real-time pathogen concentration levels to trigger containment instructions locally.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass bg-neutral-950/45 p-6 rounded-2xl border border-white/5 hover:border-emerald-500/20 transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 inline-block group-hover:scale-105 transition-transform">
                <Cpu className="w-5 h-5" />
              </span>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-emerald-400 transition-colors">Validator Compute Staking</h3>
              <p className="text-[10px] text-muted-foreground/75 leading-relaxed">
                Stake local client CPU power to run zero-knowledge verification proofs for regional containment nodes. Earn sentinel network reputation credits redeemable for PCR panels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-white/5 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6 font-mono text-[9px] text-muted-foreground/60 bg-black/40 backdrop-blur-sm">
        <div>
          <p>© 2026 Codex Sentinel Node Network. Public surveillance key cryptology.</p>
          <p className="mt-1">All data is locally stored inside client-side index ledger vaults. No central storage.</p>
        </div>

        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">ZKP Security Protocol</a>
          <a href="#" className="hover:text-white transition-colors">Wastewater Specs</a>
          <a href="#" className="hover:text-white transition-colors">Contact Node</a>
        </div>
      </footer>
    </div>
  );
}
