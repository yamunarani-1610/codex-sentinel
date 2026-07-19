"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  mockReports
} from "../../../lib/mock-data";
import { 
  ShieldCheck, 
  Calendar, 
  Database, 
  ChevronRight, 
  ChevronDown,
  RefreshCw, 
  Fingerprint, 
  KeyRound, 
  HelpCircle,
  Copy,
  UserCheck
} from "lucide-react";

export default function HealthPassportPage() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [expandedReportId, setExpandedReportId] = useState<string | null>("rep-9821");
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const toggleFlip = () => setIsFlipped(!isFlipped);

  const handleCopyHash = (hash: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground tracking-tight">Personal Codex Shield Pass</h2>
          <p className="text-xs text-muted-foreground mt-1.5 leading-normal">
            Generate and verify zero-knowledge proofs (ZKP) of health status without revealing personal identity tags.
          </p>
        </div>
        <button 
          onClick={() => {}} 
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-[10px] text-foreground font-semibold font-mono hover:bg-black/10 dark:hover:bg-white/10 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Re-sync Node Logs
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: 3D Flip QR Card (md:col-span-5) */}
        <div className="md:col-span-5 flex flex-col items-center gap-4">
          <div 
            className="w-full max-w-[320px] h-[340px] cursor-pointer group [perspective:1000px]"
            onClick={toggleFlip}
          >
            <motion.div 
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full h-full [transform-style:preserve-3d] shadow-2xl rounded-3xl"
            >
              {/* FRONT SIDE */}
              <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] glass-hologram rounded-3xl p-6 flex flex-col justify-between border border-cyan-500/20 bg-gradient-to-br from-neutral-900/90 to-cyan-950/40">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                      <Fingerprint className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-extrabold text-white tracking-widest leading-none">CODEX SHIELD</h4>
                      <p className="text-[8px] text-cyan-400 font-mono mt-1 tracking-widest uppercase font-bold">Passport Level 2</p>
                    </div>
                  </div>
                  <ShieldCheck className="w-5.5 h-5.5 text-cyan-400" />
                </div>

                {/* QR Visual */}
                <div className="w-28 h-28 mx-auto p-1.5 rounded-2xl bg-white border border-white/10 flex items-center justify-center shadow-lg">
                  <div className="w-full h-full bg-[radial-gradient(#0891b2_1.8px,transparent_1.8px)] [background-size:6px_6px] opacity-90 relative flex items-center justify-center">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-700" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-700" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-700" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-700" />
                    <div className="w-6 h-6 bg-cyan-950 rounded flex items-center justify-center text-cyan-400 text-[8px] font-bold">
                      ZK
                    </div>
                  </div>
                </div>

                {/* Status info */}
                <div className="space-y-2 text-center">
                  <p className="text-[11px] font-extrabold text-white font-mono uppercase tracking-widest">
                    STATUS: VERIFIED NEGATIVE
                  </p>
                  <div className="flex items-center justify-center gap-1.5 text-[9px] text-white/60">
                    <span>Exp: 2026-07-23</span>
                    <span>•</span>
                    <span className="text-emerald-400 font-bold font-mono tracking-wide uppercase">ACTIVE SHIELD</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[8px] font-mono text-white/50 pt-2.5 border-t border-white/5">
                  <span>ID: sentinel-881e-4392</span>
                  <span>Click to flip</span>
                </div>
              </div>

              {/* BACK SIDE */}
              <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] glass-premium rounded-3xl p-6 flex flex-col justify-between border border-indigo-500/20 bg-gradient-to-br from-neutral-900/90 to-indigo-950/40">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <KeyRound className="w-5 h-5 text-indigo-400" />
                    <div>
                      <h4 className="text-[10px] font-extrabold text-white tracking-widest leading-none">CRYPTOGRAPHIC CREDENTIAL</h4>
                      <p className="text-[8px] text-indigo-400 font-mono mt-1 uppercase font-bold tracking-wider">Zero Knowledge Proof</p>
                    </div>
                  </div>
                  <Database className="w-4 h-4 text-indigo-400" />
                </div>

                {/* Security parameters */}
                <div className="space-y-3 text-left py-4 flex-1 font-mono text-[9px]">
                  <div className="space-y-0.5">
                    <span className="text-[8px] text-muted-foreground/60 block uppercase font-bold">Decentralized DID</span>
                    <p className="text-white select-all break-all overflow-hidden text-ellipsis bg-black/30 p-1.5 rounded border border-white/5">
                      did:codex:0x7a23c89b4f9812a14e
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[8px] text-muted-foreground/60 block uppercase font-bold">Merkle Root Verification</span>
                    <p className="text-white select-all break-all overflow-hidden text-ellipsis bg-black/30 p-1.5 rounded border border-white/5">
                      0x8f2ac39dc4b7ea11fd9821
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[8px] text-muted-foreground/60 block uppercase font-bold">Encrypted Scope Claims</span>
                    <p className="text-cyan-400 bg-cyan-950/20 p-1.5 rounded border border-cyan-500/10">
                      claims: [influenza_h5n1: negative, sars_cov_3: negative]
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[8px] font-mono text-white/50 pt-2.5 border-t border-white/5">
                  <span>ZKP Proof Generated</span>
                  <span>Click to flip</span>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="text-[10px] text-center text-muted-foreground/60 max-w-[240px] leading-relaxed font-mono uppercase">
            Click the card to toggle between client status and ledger signatures.
          </p>
        </div>

        {/* Right Column: Diagnostic Timeline & Reports (md:col-span-7) */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Surveillance Timeline</h3>
          </div>

          <div className="space-y-4 relative pl-4 border-l border-black/5 dark:border-white/5">
            {mockReports.map((report, idx) => {
              const isExpanded = expandedReportId === report.id;
              
              return (
                <div key={report.id} className="relative group">
                  {/* Timeline point */}
                  <span className="absolute left-[-21px] top-4.5 w-3.5 h-3.5 rounded-full border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 flex items-center justify-center transition-all group-hover:border-cyan-400">
                    <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? "bg-cyan-400 animate-pulse" : "bg-neutral-600"}`} />
                  </span>

                  <div 
                    onClick={() => setExpandedReportId(isExpanded ? null : report.id)}
                    className={`glass bg-white/40 dark:bg-neutral-950/20 p-4 rounded-2xl border transition-all cursor-pointer select-none ${
                      isExpanded 
                        ? "border-cyan-500/20 bg-gradient-to-r from-neutral-900/60 to-cyan-950/10" 
                        : "border-black/5 dark:border-white/5 bg-black/5 hover:border-cyan-500/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-foreground tracking-tight">{report.testName}</h4>
                          <span className="text-[8px] px-1.5 py-0.5 rounded-full font-mono bg-black/5 dark:bg-white/5 text-muted-foreground uppercase font-bold border border-black/5 dark:border-white/5">
                            {report.category}
                          </span>
                        </div>
                        <p className="text-[9px] text-muted-foreground/60 font-mono mt-1.5 font-semibold uppercase">{report.date} • {report.location}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                          report.status === "Negative" || report.status === "Cleared"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                            : "bg-red-500/10 text-red-500 border border-red-500/20"
                        }`}>
                          {report.status}
                        </span>
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>

                    {/* Expanded Detail Panel */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden mt-3.5 pt-3.5 border-t border-black/5 dark:border-white/5 space-y-4"
                        >
                          {/* Biomarkers */}
                          <div className="space-y-2">
                            <span className="text-[8px] font-mono uppercase text-muted-foreground/60 block font-bold">Verified Biomarkers</span>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {report.biomarkers.map((bio, index) => (
                                <div key={index} className="p-2 rounded-xl bg-black/5 dark:bg-black/20 border border-black/5 dark:border-white/5 flex flex-col font-mono">
                                  <span className="text-[8px] text-muted-foreground/60 uppercase truncate font-bold">{bio.name}</span>
                                  <span className="text-[10px] font-bold text-foreground mt-1">{bio.value}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Genomic sequencing details if present */}
                          {report.genomicSequencing && (
                            <div className="p-3 rounded-xl bg-indigo-50/20 dark:bg-indigo-950/20 border border-indigo-500/15 space-y-2">
                              <span className="text-[8px] font-mono uppercase text-indigo-600 dark:text-indigo-400 block font-bold">
                                Genomic Sequencer Report
                              </span>
                              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                                <div>
                                  <span className="text-muted-foreground/60 text-[9px] uppercase">Lineage:</span>
                                  <p className="text-foreground font-bold mt-0.5">{report.genomicSequencing.lineage}</p>
                                </div>
                                <div>
                                  <span className="text-muted-foreground/60 text-[9px] uppercase">Pathogen Mutation Risk:</span>
                                  <p className="text-emerald-400 font-bold mt-0.5">{report.genomicSequencing.riskScore}</p>
                                </div>
                              </div>
                              <div className="text-[9px] pt-1">
                                <span className="text-muted-foreground/60 block mb-1 uppercase font-bold">Sequencer Flags:</span>
                                <div className="flex flex-wrap gap-1">
                                  {report.genomicSequencing.mutations.map((m, mIdx) => (
                                    <span key={mIdx} className="bg-white/40 dark:bg-black/40 px-1.5 py-0.5 rounded font-mono text-[9px] text-foreground border border-black/5 dark:border-white/5">
                                      {m}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* ZK Block details */}
                          <div className="flex items-center justify-between text-[9px] font-mono text-muted-foreground p-2 rounded-xl bg-black/5 dark:bg-black/15 border border-black/5 dark:border-white/5">
                            <span className="flex items-center gap-1.5">
                              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" /> Cryptographic Ledger Hash
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="text-foreground select-all">{report.hash}</span>
                              <button 
                                onClick={(e) => handleCopyHash(report.hash, e)}
                                className="p-1 rounded bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                              >
                                {copiedHash === report.hash ? (
                                  <UserCheck className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
