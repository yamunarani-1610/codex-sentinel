"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  mockReports
} from "../../../lib/mock-data";
import { 
  ShieldCheck, 
  Download,
  KeyRound,
  Dna,
  Heart,
  HelpCircle,
  Copy,
  UserCheck
} from "lucide-react";
import ProgressRing from "../../../components/charts/ProgressRing";

export default function ReportsPage() {
  const [selectedReportId, setSelectedReportId] = useState<string>("rep-9821");
  const [showZkProof, setShowZkProof] = useState(false);
  const [zkHash, setZkHash] = useState("");
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const activeReport = mockReports.find(r => r.id === selectedReportId) || mockReports[0];

  const handleGenerateZKProof = () => {
    // Generate ZKP client signature
    const signature = `zkp:proof:sha256-${Math.random().toString(36).substring(2, 15)}`;
    setZkHash(signature);
    setShowZkProof(true);
  };

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground tracking-tight font-sans">Molecular & Genomic Reports</h2>
          <p className="text-xs text-muted-foreground mt-1.5 leading-normal">
            Access secure diagnostic records, sequencing telemetry, and antibody thresholds.
          </p>
        </div>
        
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-[9px] font-bold text-foreground font-mono uppercase hover:bg-black/10 dark:hover:bg-white/10 transition-all cursor-pointer select-none btn-premium">
          <Download className="w-3.5 h-3.5" /> Export Signed JSON-LD
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Reports List (lg:col-span-4) */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-[9px] font-mono uppercase text-muted-foreground/60 px-1.5 font-bold block">Report Archives</span>
          
          <div className="space-y-2">
            {mockReports.map((report) => {
              const isSelected = selectedReportId === report.id;
              const isPositive = report.status === "Positive";

              return (
                <div
                  key={report.id}
                  onClick={() => {
                    setSelectedReportId(report.id);
                    setShowZkProof(false);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between select-none ${
                    isSelected 
                      ? "border-cyan-500/20 bg-gradient-to-r from-neutral-900/60 to-cyan-950/10 shadow-md shadow-cyan-500/5" 
                      : "border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 hover:border-cyan-500/10 dark:hover:border-cyan-500/10"
                  }`}
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-foreground truncate max-w-[180px] leading-tight">{report.testName}</h4>
                    <p className="text-[9px] text-muted-foreground/60 font-mono font-semibold uppercase mt-0.5">{report.date}</p>
                  </div>

                  <span className={`text-[8px] font-mono px-2 py-0.5 rounded-lg font-bold uppercase ${
                    isPositive 
                      ? "bg-red-500/10 text-red-500 border border-red-500/20" 
                      : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                  }`}>
                    {report.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Report Analytics (lg:col-span-8) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReport.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass bg-white/40 dark:bg-neutral-950/20 p-6 rounded-3xl border border-black/5 dark:border-white/5 space-y-6"
            >
              {/* Report Meta */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4.5 border-b border-black/5 dark:border-white/5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] font-mono uppercase bg-cyan-400/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-bold">
                      {activeReport.category}
                    </span>
                    <span className="text-[9px] text-muted-foreground/60 font-mono font-semibold uppercase">ID: {activeReport.id}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-foreground tracking-tight leading-tight">{activeReport.testName}</h3>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button 
                    onClick={handleGenerateZKProof}
                    className="px-3.5 py-2 rounded-xl bg-cyan-400 text-black text-[9px] uppercase font-bold tracking-wider hover:bg-cyan-500 transition-all flex items-center gap-1.5 shadow-lg shadow-cyan-500/5 cursor-pointer select-none btn-premium border-cyan-400/20"
                  >
                    <KeyRound className="w-3.5 h-3.5" /> Generate ZK Proof
                  </button>
                </div>
              </div>

              {/* ZK-Proof Display overlay block */}
              <AnimatePresence>
                {showZkProof && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-950/10 space-y-2.5 overflow-hidden"
                  >
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <UserCheck className="w-4 h-4" />
                      <span className="text-[9px] font-mono uppercase font-bold tracking-wider">
                        Zero Knowledge Certificate Authorized
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">
                      This signature proves you tested negative for H5N1/SARS-CoV-3 on {activeReport.date} without revealing your DID public keys, identity vectors, or biological telemetry.
                    </p>
                    <div className="p-3 bg-white/40 dark:bg-black/40 rounded-xl border border-black/5 dark:border-white/5 text-[9px] font-mono text-emerald-400 select-all break-all leading-normal flex items-center justify-between gap-3">
                      <span>{zkHash}</span>
                      <button 
                        onClick={() => handleCopyHash(zkHash)}
                        className="p-1 rounded bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer shrink-0"
                      >
                        {copiedHash === zkHash ? (
                          <UserCheck className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3 text-muted-foreground hover:text-white" />
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Biomarkers Rings */}
              <div className="space-y-3">
                <span className="text-[9px] font-mono uppercase text-muted-foreground/60 font-bold block">Immunity telemetry indicators</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Circle 1 */}
                  <div className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 flex flex-col items-center gap-3.5 hover:border-cyan-500/10 transition-colors">
                    <ProgressRing value={88} size={70} strokeWidth={6} color="rgb(34, 197, 94)" showText={true} />
                    <div className="text-center space-y-0.5">
                      <span className="text-[10px] font-bold text-foreground flex items-center justify-center gap-1 font-mono uppercase">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> T-Cell Response
                      </span>
                      <p className="text-[8px] text-muted-foreground/60 font-mono font-semibold uppercase">Robust protection</p>
                    </div>
                  </div>

                  {/* Circle 2 */}
                  <div className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 flex flex-col items-center gap-3.5 hover:border-cyan-500/10 transition-colors">
                    <ProgressRing value={64} size={70} strokeWidth={6} color="rgb(6, 182, 212)" showText={true} />
                    <div className="text-center space-y-0.5">
                      <span className="text-[10px] font-bold text-foreground flex items-center justify-center gap-1 font-mono uppercase">
                        <Heart className="w-3.5 h-3.5 text-cyan-400" /> IgG Antibody
                      </span>
                      <p className="text-[8px] text-muted-foreground/60 font-mono font-semibold uppercase">Persistence: 6m</p>
                    </div>
                  </div>

                  {/* Circle 3 */}
                  <div className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 flex flex-col items-center gap-3.5 hover:border-cyan-500/10 transition-colors">
                    <ProgressRing value={99.8} size={70} strokeWidth={6} color="rgb(99, 102, 241)" showText={true} />
                    <div className="text-center space-y-0.5">
                      <span className="text-[10px] font-bold text-foreground flex items-center justify-center gap-1 font-mono uppercase">
                        <Dna className="w-3.5 h-3.5 text-indigo-400" /> Genomic stability
                      </span>
                      <p className="text-[8px] text-muted-foreground/60 font-mono font-semibold uppercase">Integrity: High</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Genomic sequence logs if present */}
              {activeReport.genomicSequencing ? (
                <div className="space-y-3">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground/60 font-bold block">Viral Genome Sequencing</span>
                  <div className="p-4.5 rounded-2xl border border-black/5 dark:border-white/5 bg-white/40 dark:bg-white/5 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-muted-foreground/60 text-[9px] uppercase">Lineage:</span>
                        <p className="text-foreground font-bold mt-1">{activeReport.genomicSequencing.lineage}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground/60 text-[9px] uppercase">Pathogen Mutation Risk:</span>
                        <p className="text-emerald-600 dark:text-emerald-400 font-bold mt-1">{activeReport.genomicSequencing.riskScore}</p>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono text-muted-foreground/60 block font-bold uppercase">Observed mutations vs base lineage:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeReport.genomicSequencing.mutations.map((mut, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded font-mono text-[9px] bg-white/40 dark:bg-black/40 text-foreground border border-black/5 dark:border-white/5">
                            {mut}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground/60 font-bold block">Genome Sequencing status</span>
                  <div className="p-4 rounded-2xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-center text-xs text-muted-foreground/60 py-8 font-mono uppercase">
                    No active genomic sequencing requested for this panel.
                  </div>
                </div>
              )}

              {/* Diagnostics Biomarkers details table */}
              <div className="space-y-3">
                <span className="text-[9px] font-mono uppercase text-muted-foreground/60 font-bold block">Diagnostic Biomarker Metrics</span>
                <div className="border border-black/5 dark:border-white/5 rounded-2xl overflow-hidden font-mono text-[10px]">
                  <div className="grid grid-cols-3 bg-black/5 dark:bg-white/5 p-2.5 text-muted-foreground/80 border-b border-black/5 dark:border-white/5 uppercase font-bold">
                    <span>Biomarker</span>
                    <span>Observed Value</span>
                    <span>Status Badge</span>
                  </div>
                  <div className="divide-y divide-black/5 dark:divide-white/5">
                    {activeReport.biomarkers.map((bio, index) => (
                      <div key={index} className="grid grid-cols-3 p-2.5 text-foreground">
                        <span className="font-semibold">{bio.name}</span>
                        <span className="font-bold">{bio.value}</span>
                        <span>
                          <span className={`px-2 py-0.5 rounded-lg font-bold uppercase ${
                            bio.status === "normal" 
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
                              : "bg-amber-500/10 text-amber-500"
                          }`}>
                            {bio.status}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
