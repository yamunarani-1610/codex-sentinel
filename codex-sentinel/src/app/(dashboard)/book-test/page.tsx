"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  mockTestsList 
} from "../../../lib/mock-data";
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Calendar, 
  Fingerprint, 
  Clock, 
  Sparkles,
  Home,
  Building,
  KeyRound,
  ShieldCheck
} from "lucide-react";

export default function BookTestPage() {
  const [step, setStep] = useState(1);
  
  // Form State
  const [selectedTestId, setSelectedTestId] = useState<string>("t-1");
  const [collectionMethod, setCollectionMethod] = useState<"clinical" | "home">("home");
  const [selectedDate, setSelectedDate] = useState<string>("2026-07-21");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("10:00 AM - 11:30 AM");
  const [completedDID, setCompletedDID] = useState<string>("");

  const steps = [
    { number: 1, name: "Test Type" },
    { number: 2, name: "Method" },
    { number: 3, name: "Schedule" },
    { number: 4, name: "ZK-Identity" }
  ];

  const handleNextStep = () => {
    if (step === 3) {
      // Generate a mock secure credential hash
      setCompletedDID(`did:codex:zk-proof-${Math.random().toString(36).substring(2, 15)}`);
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  // Date generators
  const dates = ["2026-07-21", "2026-07-22", "2026-07-23", "2026-07-24", "2026-07-25"];
  const timeSlots = [
    "08:30 AM - 10:00 AM",
    "10:00 AM - 11:30 AM",
    "01:00 PM - 02:30 PM",
    "03:00 PM - 04:30 PM"
  ];

  // Animation variants for stepping
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" as const }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.2 }
    })
  };

  const currentTest = mockTestsList.find(t => t.id === selectedTestId);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Stepper Progress bar */}
      <div className="glass bg-white/40 dark:bg-neutral-950/20 p-4 rounded-2xl border border-black/5 dark:border-white/5 flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-500" style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }} />
        
        {steps.map((s) => (
          <div key={s.number} className="flex items-center gap-2 relative z-10 select-none">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
              step >= s.number 
                ? "bg-cyan-400 text-black border-cyan-400 shadow-md shadow-cyan-500/20" 
                : "border-black/10 dark:border-white/10 text-muted-foreground bg-white dark:bg-neutral-950"
            }`}>
              {step > s.number ? <Check className="w-3.5 h-3.5 stroke-[3px]" /> : s.number}
            </span>
            <span className={`text-[9px] uppercase font-bold tracking-wider hidden sm:inline ${
              step >= s.number ? "text-foreground" : "text-muted-foreground/60"
            }`}>
              {s.name}
            </span>
          </div>
        ))}
      </div>

      {/* Main stepper area with Slide animations */}
      <div className="min-h-[360px] relative overflow-hidden p-6 glass bg-white/40 dark:bg-neutral-950/20 rounded-3xl border border-black/5 dark:border-white/5">
        <AnimatePresence mode="wait" initial={false}>
          {step === 1 && (
            <motion.div
              key="step-1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-4"
            >
              <div>
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Select Molecular Panel</h3>
                <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono uppercase">Choose diagnostic scope for your physical sample.</p>
              </div>

              <div className="space-y-3">
                {mockTestsList.map((test) => (
                  <div
                    key={test.id}
                    onClick={() => setSelectedTestId(test.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-start ${
                      selectedTestId === test.id 
                        ? "border-cyan-500/20 bg-cyan-500/5 dark:bg-cyan-950/15 shadow-md shadow-cyan-500/5" 
                        : "border-black/5 dark:border-white/5 bg-black/5 hover:border-cyan-500/10"
                    }`}
                  >
                    <div className="space-y-2 flex-1 pr-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-xs font-bold text-foreground leading-none">{test.name}</h4>
                        <span className="text-[8px] px-1.5 py-0.5 rounded-lg font-mono bg-black/5 dark:bg-white/5 text-cyan-600 dark:text-cyan-400 border border-black/5 dark:border-white/5 uppercase font-bold">
                          {test.technology}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground/80 leading-relaxed font-mono">{test.description}</p>
                    </div>

                    <div className="text-right space-y-1 shrink-0 pl-2">
                      <span className="text-xs font-bold text-foreground font-mono">{test.price}</span>
                      <p className="text-[9px] text-muted-foreground/60 font-mono font-semibold uppercase">{test.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-4"
            >
              <div>
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Choose Sample Collection Method</h3>
                <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono uppercase">Determine how your diagnostic sample is submitted.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  onClick={() => setCollectionMethod("home")}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-3.5 ${
                    collectionMethod === "home" 
                      ? "border-cyan-500/20 bg-cyan-500/5 dark:bg-cyan-950/15 shadow-md shadow-cyan-500/5" 
                      : "border-black/5 dark:border-white/5 bg-black/5 hover:border-cyan-500/10"
                  }`}
                >
                  <Home className="w-6 h-6 text-cyan-400" />
                  <div>
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Anonymized Home Kit</h4>
                    <p className="text-[10px] text-muted-foreground/80 mt-1.5 leading-relaxed font-mono">
                      Receive an encrypted specimen barcode and tube. Deliver your sample to any local node mailbox slot anonymously.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => setCollectionMethod("clinical")}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-3.5 ${
                    collectionMethod === "clinical" 
                      ? "border-cyan-500/20 bg-cyan-500/5 dark:bg-cyan-950/15 shadow-md shadow-cyan-500/5" 
                      : "border-black/5 dark:border-white/5 bg-black/5 hover:border-cyan-500/10"
                  }`}
                >
                  <Building className="w-6 h-6 text-indigo-400" />
                  <div>
                    <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">Clinical Node Hub</h4>
                    <p className="text-[10px] text-muted-foreground/80 mt-1.5 leading-relaxed font-mono">
                      Schedule a rapid-sequencing appointment at one of our high-throughput clinical collection centers.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-4"
            >
              <div>
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Select Node Schedule</h3>
                <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono uppercase">Reserve date and hours for processing sample telemetry.</p>
              </div>

              <div className="space-y-4">
                {/* Date buttons grid */}
                <div className="space-y-2">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground/60 flex items-center gap-1.5 font-bold">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Available Processing Days
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {dates.map((d) => {
                      const dayName = new Date(d).toLocaleDateString("en-US", { weekday: "short" });
                      const dayNum = new Date(d).toLocaleDateString("en-US", { day: "numeric" });
                      return (
                        <button
                          key={d}
                          onClick={() => setSelectedDate(d)}
                          className={`py-2.5 rounded-xl border flex flex-col items-center justify-center font-mono transition-all cursor-pointer ${
                            selectedDate === d 
                              ? "bg-cyan-400/10 border-cyan-500/20 text-cyan-600 dark:text-cyan-400 shadow-md shadow-cyan-500/5" 
                              : "border-black/5 dark:border-white/5 bg-black/5 text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <span className="text-[8px] uppercase leading-none font-bold tracking-wider">{dayName}</span>
                          <span className="text-xs font-bold mt-1.5 leading-none">{dayNum}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time slot lists */}
                <div className="space-y-2">
                  <span className="text-[9px] font-mono uppercase text-muted-foreground/60 flex items-center gap-1.5 font-bold">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" /> Select Dispatch Window
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {timeSlots.map((ts) => (
                      <button
                        key={ts}
                        onClick={() => setSelectedTimeSlot(ts)}
                        className={`p-2.5 rounded-xl border text-xs font-bold font-mono transition-all text-left flex items-center justify-between cursor-pointer ${
                          selectedTimeSlot === ts 
                            ? "bg-cyan-400/10 border-cyan-500/20 text-cyan-600 dark:text-cyan-400 shadow-md shadow-cyan-500/5" 
                            : "border-black/5 dark:border-white/5 bg-black/5 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {ts}
                        {selectedTimeSlot === ts && <Check className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-5 text-center flex flex-col items-center justify-center py-4"
            >
              <div className="w-12 h-12 rounded-full bg-cyan-400/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 animate-bounce shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              
              <div>
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">ZK-Credentials Generated</h3>
                <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono uppercase">Your anonymous dispatch booking has been registered.</p>
              </div>

              <div className="glass bg-white/40 dark:bg-black/40 p-4.5 rounded-2xl border border-black/5 dark:border-white/5 w-full max-w-md space-y-3.5 text-left font-mono">
                <div className="flex justify-between items-center text-[9px] border-b border-black/5 dark:border-white/5 pb-2.5">
                  <span className="text-muted-foreground/60 uppercase font-bold flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-cyan-400" /> Anonymous DID Token
                  </span>
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded">LOCKED</span>
                </div>
                
                <p className="text-[10px] text-foreground select-all break-all leading-normal bg-white/40 dark:bg-black/40 p-3 rounded-xl border border-black/5 dark:border-white/5">
                  {completedDID}
                </p>

                <div className="grid grid-cols-2 gap-2 text-[9px] pt-1 text-muted-foreground/80">
                  <div>
                    <span className="uppercase text-[8px]">Selected Test:</span>
                    <p className="text-foreground font-bold mt-0.5">{currentTest?.name}</p>
                  </div>
                  <div>
                    <span className="uppercase text-[8px]">Schedule Date:</span>
                    <p className="text-foreground font-bold mt-0.5">{selectedDate}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[9px] text-muted-foreground/80 max-w-sm font-mono leading-normal">
                <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Save this credentials hash. It is the only key linked to your physical sequence results.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between select-none">
        {step > 1 && step < 4 ? (
          <button
            onClick={handlePrevStep}
            className="flex items-center gap-1 px-4 py-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-all bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 rounded-xl border border-black/5 dark:border-white/5 cursor-pointer btn-premium"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
        ) : (
          <div />
        )}

        {step < 4 ? (
          <button
            onClick={handleNextStep}
            className="flex items-center gap-1 px-5 py-2.5 text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-500 transition-all rounded-xl shadow-lg shadow-cyan-500/10 ml-auto cursor-pointer btn-premium border-cyan-400/20"
          >
            {step === 3 ? "Generate Pass & Book" : "Next step"} <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setStep(1)}
            className="flex items-center gap-1 px-5 py-2.5 text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-500 transition-all rounded-xl shadow-lg shadow-cyan-500/10 mx-auto cursor-pointer btn-premium border-cyan-400/20"
          >
            Book Another Panel
          </button>
        )}
      </div>
    </div>
  );
}
