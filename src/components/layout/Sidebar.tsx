"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  Settings,
  Hexagon,
  Share2,
  Brain,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  {
    name: "The Hive",
    sub: "Command Center",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Bee-Hive Map",
    sub: "Network Topology",
    href: "/bee-hive",
    icon: Hexagon,
  },
  {
    name: "AI Watch",
    sub: "Live Intelligence",
    href: "/ai-watch",
    icon: Brain,
  },
  {
    name: "The Swarm",
    sub: "Omni-Channel Matrix",
    href: "/omni-channel",
    icon: Share2,
  },
  {
    name: "The Field",
    sub: "Member Workspace",
    href: "/workspace",
    icon: CheckSquare,
  },
  {
    name: "The Forge",
    sub: "Content Auditor",
    href: "/auditor",
    icon: Sparkles,
  },
  {
    name: "Ground-Force",
    sub: "Ambassador Tracker",
    href: "/ambassadors",
    icon: Users,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen bg-charcoal-deep border-r border-charcoal-mid flex flex-col hidden md:flex">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-charcoal-mid">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-lg bg-gold flex items-center justify-center text-charcoal-deep font-black text-xl flex-shrink-0">
            7
            {/* AI pulse dot */}
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-charcoal-deep">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
            </span>
          </div>
          <div>
            <span className="text-lg font-bold tracking-wider text-text-light leading-none block">
              BEES <span className="text-gold">AI-OS</span>
            </span>
            <span className="text-[10px] text-text-muted uppercase tracking-widest">
              Lumen-30G Sprint
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href}>
              <div
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${
                    isActive
                      ? "text-gold bg-gold/10 border border-gold/20"
                      : "text-text-main hover:text-text-light hover:bg-charcoal-mid/60 border border-transparent"
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gold rounded-r-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon
                  className={`w-5 h-5 flex-shrink-0 ${
                    isActive
                      ? "text-gold"
                      : "text-text-muted group-hover:text-gold transition-colors"
                  }`}
                />
                <div className="min-w-0">
                  <span className="font-semibold text-sm block leading-tight">
                    {item.name}
                  </span>
                  <span className="text-[10px] text-text-muted leading-tight block">
                    {item.sub}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom: Settings + Sprint status */}
      <div className="p-3 border-t border-charcoal-mid space-y-2">
        {/* Sprint progress */}
        <div className="px-4 py-3 bg-charcoal-mid/60 rounded-xl border border-charcoal-light">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
              30-Day Sprint
            </span>
            <span className="text-[10px] font-bold text-gold">Day 14/30</span>
          </div>
          <div className="w-full h-1 bg-charcoal-deep rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "46.6%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full bg-gold rounded-full"
            />
          </div>
          <p className="text-[10px] text-text-muted mt-1.5 text-right">46.6% complete</p>
        </div>

        <button className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-xl text-text-muted hover:text-text-light hover:bg-charcoal-mid/60 transition-all group border border-transparent hover:border-charcoal-light">
          <Settings className="w-4 h-4 group-hover:text-gold transition-colors" />
          <span className="font-medium text-sm">Settings</span>
        </button>
      </div>
    </aside>
  );
}
