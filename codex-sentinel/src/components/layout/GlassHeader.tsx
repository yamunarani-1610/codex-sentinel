"use client";

import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Sun, Moon, Bell, Menu, ShieldAlert, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GlassHeaderProps {
  onToggleSidebar: () => void;
}

export default function GlassHeader({ onToggleSidebar }: GlassHeaderProps) {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getPageTitle = () => {
    switch (pathname) {
      case "/dashboard":
        return "Command Hub";
      case "/passport":
        return "Encrypted Health Passport";
      case "/sentinel":
        return "Surveillance Network";
      case "/book-test":
        return "Book Molecular Test";
      case "/reports":
        return "Diagnostic Reports";
      case "/alerts":
        return "Surveillance Alerts";
      case "/trust":
        return "Gamified Trust Rating";
      case "/profile":
        return "Digital Health Credential";
      case "/settings":
        return "Security & Privacy Preferences";
      default:
        return "Codex Sentinel Passport";
    }
  };

  const notificationList = [
    { id: 1, title: "H5N1 Waste-water Load Spike", time: "2h ago", type: "critical" },
    { id: 2, title: "ZKP Health Pass Expiring in 4 days", time: "1d ago", type: "warning" },
    { id: 3, title: "Sentinel Node Contribution Verified (+250 XP)", time: "2d ago", type: "success" }
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-black/5 dark:border-white/5 bg-white/30 dark:bg-neutral-950/20 h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {/* Mobile Sidebar Trigger */}
        <button
          onClick={onToggleSidebar}
          className="p-1.5 rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-foreground transition-all md:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-xs sm:text-sm font-bold tracking-tight text-foreground leading-none">
            {getPageTitle()}
          </h1>
          <p className="text-[9px] text-muted-foreground/60 mt-1.5 hidden sm:block font-mono font-semibold uppercase">
            Node status: Connected • Encrypted Session
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Quick Trust Score Widget */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5">
          <Award className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
          <span className="text-[10px] font-mono font-bold text-foreground">
            Trust Rating: 840 XP
          </span>
        </div>

        {/* Notifications Toggle */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-muted-foreground hover:text-foreground transition-all relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                {/* Backdrop Clicker */}
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                
                {/* Notification Panel */}
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 mt-3 w-80 glass border border-black/5 dark:border-white/10 bg-white/95 dark:bg-neutral-950/90 rounded-2xl shadow-2xl z-50 p-4"
                >
                  <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-2.5 mb-2.5">
                    <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">Notifications Feed</span>
                    <button className="text-[9px] text-cyan-600 dark:text-cyan-400 font-mono hover:underline font-bold uppercase cursor-pointer">Mark all read</button>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto scrollbar-thin">
                    {notificationList.map((item) => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/5 dark:border-white/5 text-xs transition-colors flex items-start gap-2.5"
                      >
                        <ShieldAlert className={`w-4 h-4 shrink-0 mt-0.5 ${
                          item.type === 'critical' 
                            ? 'text-red-500' 
                            : item.type === 'warning' 
                            ? 'text-amber-500' 
                            : 'text-emerald-400'
                        }`} />
                        <div>
                          <p className="font-semibold text-foreground leading-tight text-[11px]">{item.title}</p>
                          <span className="text-[9px] text-muted-foreground/60 font-mono mt-1 block">{item.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Light/Dark Toggle */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-muted-foreground hover:text-foreground transition-all cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            )}
          </button>
        )}
      </div>
    </header>
  );
}
