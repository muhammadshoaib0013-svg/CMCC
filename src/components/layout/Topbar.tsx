"use client";

import { useState, useEffect } from "react";
import { Bell, Search, Brain, Zap, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AGENT_THOUGHTS = [
  "Scanning Reddit r/MachineLearning...",
  "Analyzing competitor sentiment on LinkedIn...",
  "Evaluating TikTok hook velocity...",
  "Cross-referencing #AIAgents trend data...",
  "Drafting response to Discord inquiry...",
  "Monitoring AskLumenAI brand mentions...",
  "Calculating viral probability scores...",
];

export function Topbar() {
  const [agentThought, setAgentThought] = useState(0);
  const [showThought, setShowThought] = useState(true);

  // Cycle through agent thoughts every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShowThought(false);
      setTimeout(() => {
        setAgentThought((prev) => (prev + 1) % AGENT_THOUGHTS.length);
        setShowThought(true);
      }, 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-charcoal-deep/90 backdrop-blur-md border-b border-charcoal-mid flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Search */}
      <div className="flex-1 max-w-sm">
        <div className="relative group">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-gold transition-colors" />
          <input
            type="text"
            placeholder="Search campaigns, tasks, ambassadors..."
            className="w-full bg-charcoal-mid/50 border border-charcoal-light text-text-light placeholder-text-muted text-sm rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
          />
        </div>
      </div>

      {/* Centre: AI Agent Monitor */}
      <div className="flex-1 flex justify-center px-4">
        <div className="hidden lg:flex items-center gap-2.5 bg-charcoal-mid/60 border border-charcoal-light rounded-full px-4 py-2 max-w-sm w-full">
          {/* Pulsing brain icon */}
          <div className="relative flex-shrink-0">
            <Brain className="w-4 h-4 text-gold" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
            </span>
          </div>

          <AnimatePresence mode="wait">
            {showThought && (
              <motion.span
                key={agentThought}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="text-xs text-text-muted truncate"
              >
                <span className="text-gold font-bold">AI Agent:</span>{" "}
                {AGENT_THOUGHTS[agentThought]}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Typing dots */}
          <div className="flex gap-0.5 flex-shrink-0 ml-auto">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1 h-1 rounded-full bg-gold/60"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Growth badge */}
        <div className="hidden md:flex items-center gap-1.5 bg-success/10 border border-success/20 text-success text-xs font-bold px-3 py-1.5 rounded-full">
          <TrendingUp className="w-3 h-3" />
          +15% Today
        </div>

        {/* Notifications */}
        <button className="relative text-text-muted hover:text-gold transition-colors p-1.5 rounded-lg hover:bg-charcoal-mid">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full border border-charcoal-deep" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2.5 pl-4 border-l border-charcoal-mid">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-text-light leading-tight">Alex Director</p>
            <p className="text-[10px] text-text-muted">Agency Lead</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 border border-gold/30 flex items-center justify-center text-gold font-bold text-sm">
            AD
          </div>
        </div>
      </div>
    </header>
  );
}
