"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../../components/layout/Sidebar";
import GlassHeader from "../../components/layout/GlassHeader";
import { X } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground transition-colors duration-500">
      {/* Desktop Sidebar (Sidebar hidden on mobile) */}
      <Sidebar className="hidden md:flex shrink-0 z-20" />

      {/* Mobile Drawer (Uses Framer Motion overlays) */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
            />

            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-72 flex md:hidden"
            >
              <div className="relative w-full h-full flex">
                <Sidebar className="w-full flex-1" onItemClick={() => setSidebarOpen(false)} />
                {/* Close Button overlay */}
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="absolute top-4 right-[-48px] p-2 rounded-xl glass text-foreground border border-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Inner Frame */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/2 dark:bg-cyan-500/5 glow-orb pointer-events-none z-0" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-500/2 dark:bg-indigo-500/5 glow-orb pointer-events-none z-0" />

        <GlassHeader onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        {/* Page Content area */}
        <main className="flex-1 overflow-y-auto z-10 relative scrollbar-thin">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
