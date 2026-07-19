"use client";

import { useState } from "react";
import { 
  ShieldCheck, 
  Fingerprint, 
  KeyRound, 
  MapPin, 
  Calendar, 
  Check, 
  Copy, 
  Lock,
  Eye,
  Heart
} from "lucide-react";

export default function ProfilePage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showPrivateKey, setShowPrivateKey] = useState(false);

  const keys = {
    did: "did:codex:0x7a23c89b4f9812a14ed28532f819",
    publicKey: "0x8f2ac39dc4b7ea11fd9821a3672fb09c8df34062a4",
    privateSeed: "seed_entropy_zkp_28491823908401928409182049182"
  };

  const emergencySummary = {
    bloodType: "O-Positive",
    allergies: "Penicillin, Sulfa drugs",
    activeVaccinations: "SARS-CoV-2 (4 doses), H5N1 (1 dose), Tdap",
    emergencyContact: "Anonymized ZKP Delegate Key (0xcd2e...f82a)"
  };

  const handleCopy = (val: string, keyName: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(keyName);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Decentralized Health Identity</h2>
        <p className="text-xs text-muted-foreground mt-1.5 leading-normal">
          Review your pseudonymous keypair credentials and critical clinical metrics stored inside your local secure vault.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Key Metadata (md:col-span-7) */}
        <div className="md:col-span-7 space-y-6">
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
            <div className="flex items-center gap-2">
              <Fingerprint className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Cryptographic Credentials</h3>
            </div>

            <div className="space-y-4 font-mono text-[9px] font-semibold">
              {/* DID */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5">
                <div className="flex justify-between items-center text-muted-foreground/60">
                  <span>DECENTRALIZED IDENTITY (DID)</span>
                  <button 
                    onClick={() => handleCopy(keys.did, "did")}
                    className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                  >
                    {copiedKey === "did" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-white" />}
                  </button>
                </div>
                <p className="text-foreground select-all break-all leading-normal text-[10px]">{keys.did}</p>
              </div>

              {/* Public Key */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5">
                <div className="flex justify-between items-center text-muted-foreground/60">
                  <span>PUBLIC SIGNING KEY</span>
                  <button 
                    onClick={() => handleCopy(keys.publicKey, "pub")}
                    className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                  >
                    {copiedKey === "pub" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-white" />}
                  </button>
                </div>
                <p className="text-foreground select-all break-all leading-normal text-[10px]">{keys.publicKey}</p>
              </div>

              {/* Private Seed */}
              <div className="space-y-2 p-3.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5 relative">
                <div className="flex justify-between items-center text-muted-foreground/60">
                  <span className="flex items-center gap-1 text-red-400 font-bold">
                    <Lock className="w-3.5 h-3.5 text-red-500 animate-pulse" /> SECRET KEY SEED (NEVER SHARE)
                  </span>
                  <div className="flex gap-1.5">
                    <button 
                      onClick={() => setShowPrivateKey(!showPrivateKey)}
                      className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-muted-foreground hover:text-white" />
                    </button>
                    <button 
                      onClick={() => handleCopy(keys.privateSeed, "seed")}
                      className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                      disabled={!showPrivateKey}
                    >
                      {copiedKey === "seed" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-white" />}
                    </button>
                  </div>
                </div>
                <p className="text-foreground select-all break-all leading-normal text-[10px] filter transition-all duration-300" style={{ filter: showPrivateKey ? "none" : "blur(4px)" }}>
                  {keys.privateSeed}
                </p>
              </div>
            </div>
          </div>

          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 bg-gradient-to-tr from-cyan-950/10 to-transparent space-y-2.5">
            <span className="text-[9px] font-mono uppercase text-cyan-600 dark:text-cyan-400 font-bold block">Telemetry Registry</span>
            <div className="flex items-center justify-between text-xs py-1.5 border-b border-black/5 dark:border-white/5">
              <span className="text-muted-foreground/60 flex items-center gap-1.5 font-mono uppercase text-[9px] font-bold"><MapPin className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> Region Node</span>
              <span className="text-foreground font-mono font-semibold">Sector 4 (Boston Metro)</span>
            </div>
            <div className="flex items-center justify-between text-xs py-1.5">
              <span className="text-muted-foreground/60 flex items-center gap-1.5 font-mono uppercase text-[9px] font-bold"><Calendar className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> Registry Date</span>
              <span className="text-foreground font-mono font-semibold">2025-08-14 10:24 UTC</span>
            </div>
          </div>
        </div>

        {/* Right Column: Emergency Summary (md:col-span-5) */}
        <div className="md:col-span-5 space-y-6">
          <div className="glass bg-white/40 dark:bg-neutral-950/20 p-5 rounded-3xl border border-black/5 dark:border-white/5 space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="w-4.5 h-4.5 text-red-500 animate-pulse" />
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Emergency Clinical Summary</h3>
            </div>

            <p className="text-[10px] text-muted-foreground/60 leading-relaxed font-mono uppercase">
              In high-risk medical scenarios, responders can query this ZK-Proof summary package using your physical wristband NFC tag.
            </p>

            <div className="space-y-3 font-mono text-[9px]">
              <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex justify-between items-center">
                <span className="text-muted-foreground/60 uppercase font-bold">BLOOD TYPE:</span>
                <span className="text-foreground font-bold text-xs">{emergencySummary.bloodType}</span>
              </div>

              <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <span className="text-muted-foreground/60 uppercase font-bold">ALLERGIES:</span>
                <p className="text-foreground font-bold text-[10px]">{emergencySummary.allergies}</p>
              </div>

              <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <span className="text-muted-foreground/60 uppercase font-bold">VACCINATION CLAIMS:</span>
                <p className="text-cyan-600 dark:text-cyan-400 font-bold leading-relaxed text-[10px]">{emergencySummary.activeVaccinations}</p>
              </div>

              <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <span className="text-muted-foreground/60 uppercase font-bold">ZK EMERGENCY DELEGATE KEY:</span>
                <p className="text-foreground break-all leading-normal">{emergencySummary.emergencyContact}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
