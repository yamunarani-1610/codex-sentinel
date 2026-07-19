"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  QrCode, 
  Activity, 
  CalendarPlus, 
  FileText, 
  Bell, 
  Award, 
  User, 
  Settings, 
  ShieldAlert,
  ArrowUpRight,
  Fingerprint
} from "lucide-react";
import { cn } from "../../lib/utils";

interface SidebarProps {
  className?: string;
  onItemClick?: () => void;
}

export default function Sidebar({ className, onItemClick }: SidebarProps) {
  const pathname = usePathname();

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Health Passport", href: "/passport", icon: QrCode },
    { name: "Sentinel Network", href: "/sentinel", icon: Activity },
    { name: "Book Test", href: "/book-test", icon: CalendarPlus },
    { name: "Reports", href: "/reports", icon: FileText },
    { name: "Community Alerts", href: "/alerts", icon: Bell, badge: 3 },
    { name: "Trust Score", href: "/trust", icon: Award },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <aside className={cn("w-64 glass border-r border-black/5 dark:border-white/5 flex flex-col h-full bg-white/40 dark:bg-neutral-950/40", className)}>
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-black/5 dark:border-white/5 gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/10 dark:shadow-cyan-500/5 select-none shrink-0">
          <ShieldAlert className="w-4.5 h-4.5 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-[11px] uppercase tracking-widest text-foreground leading-none">
            Codex Sentinel
          </span>
          <span className="text-[9px] text-cyan-600 dark:text-cyan-400 font-mono mt-1 tracking-normal uppercase font-semibold">
            Passport Node v1.4
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1.5 scrollbar-thin">
        <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/60 px-3 mb-3 select-none">
          Health Telemetry
        </div>
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onItemClick}
              className={cn(
                "group relative flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-300 text-xs font-medium tracking-tight overflow-hidden",
                isActive 
                  ? "text-foreground font-semibold" 
                  : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              {/* Sliding Highlight */}
              {isActive && (
                <motion.div
                  layoutId="active-nav-glow"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-indigo-500/5 to-transparent border-l-2 border-cyan-400 rounded-xl z-0"
                  transition={{ type: "spring" as const, stiffness: 380, damping: 30 }}
                />
              )}

              <span className="relative z-10 flex items-center gap-3">
                <Icon className={cn(
                  "w-4 h-4 transition-colors duration-300", 
                  isActive ? "text-cyan-500 dark:text-cyan-400" : "text-muted-foreground group-hover:text-foreground"
                )} />
                {item.name}
              </span>

              {item.badge && (
                <span className="relative z-10 px-1.5 py-0.5 text-[9px] font-bold font-mono rounded bg-red-500 text-white animate-pulse">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Branding & Link to Landing */}
      <div className="p-4 border-t border-black/5 dark:border-white/5 space-y-4 bg-black/5 dark:bg-neutral-950/20">
        <div className="glass bg-white/40 dark:bg-neutral-950/40 p-3 rounded-2xl border border-black/5 dark:border-white/5 space-y-2.5 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-12 h-12 rounded-full bg-cyan-400/5 blur-xl group-hover:bg-cyan-400/10 transition-all duration-300" />
          
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-mono text-muted-foreground/60 uppercase">Identity Mode</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
            <span className="text-[11px] font-bold text-foreground tracking-tight">
              Zero-Knowledge DID
            </span>
          </div>
          
          <p className="text-[9px] font-mono text-muted-foreground overflow-hidden text-ellipsis whitespace-nowrap bg-white/20 dark:bg-black/20 p-1.5 rounded-lg border border-black/5 dark:border-white/5">
            did:codex:0x7a2...b439
          </p>
        </div>

        <Link
          href="/"
          className="flex items-center justify-between text-[10px] text-muted-foreground/80 hover:text-foreground transition-colors duration-200 uppercase tracking-widest font-bold font-mono px-1 py-1"
        >
          View Landing
          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-foreground" />
        </Link>
      </div>
    </aside>
  );
}
