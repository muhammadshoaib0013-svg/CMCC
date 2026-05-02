"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, ShieldAlert, Activity, MessageSquare, ToggleLeft, ToggleRight, Settings2 } from "lucide-react";

export default function AIWatchDashboard() {
  const [autoMonitor, setAutoMonitor] = useState(true);
  const [autoRespond, setAutoRespond] = useState(false);
  const [sensitivity, setSensitivity] = useState(85);

  const globalFeed = [
    { type: "mention", text: "New mention on Reddit: 'Lumen AI just changed how I work...'", platform: "Reddit", time: "2m ago", alert: false },
    { type: "trend", text: "Trending Topic: #AIAgents in tech sector.", platform: "Twitter", time: "15m ago", alert: false },
    { type: "competitor", text: "Competitor X just launched a new feature: 'Auto-reply bot'", platform: "LinkedIn", time: "1h ago", alert: true },
    { type: "mention", text: "Customer inquiry via Discord on pricing tiers.", platform: "Discord", time: "2h ago", alert: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
          <Brain className="w-6 h-6 text-gold" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text-light">AI Agentic Watch</h1>
          <p className="text-text-main text-sm">Autonomous Surveillance & Standard Audit Engine Configuration</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-6">
            <h2 className="text-xl font-bold text-text-light mb-6 flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-gold" />
              Agent Directives
            </h2>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-text-light flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-500" />
                    Auto-Monitoring
                  </h3>
                  <p className="text-xs text-text-muted mt-1">24/7 autonomous surveillance</p>
                </div>
                <button onClick={() => setAutoMonitor(!autoMonitor)}>
                  {autoMonitor ? <ToggleRight className="w-8 h-8 text-gold" /> : <ToggleLeft className="w-8 h-8 text-charcoal-light" />}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-text-light flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-500" />
                    Auto-Responder Logic
                  </h3>
                  <p className="text-xs text-text-muted mt-1">Draft replies to queries automatically</p>
                </div>
                <button onClick={() => setAutoRespond(!autoRespond)}>
                  {autoRespond ? <ToggleRight className="w-8 h-8 text-gold" /> : <ToggleLeft className="w-8 h-8 text-charcoal-light" />}
                </button>
              </div>

              <div className="pt-4 border-t border-charcoal-light">
                <h3 className="font-semibold text-text-light mb-4 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  Audit Sensitivity (World Class Standards)
                </h3>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sensitivity}
                  onChange={(e) => setSensitivity(parseInt(e.target.value))}
                  className="w-full h-2 bg-charcoal-deep rounded-lg appearance-none cursor-pointer accent-gold"
                />
                <div className="flex justify-between text-xs text-text-muted mt-2">
                  <span>Lenient</span>
                  <span className="text-gold font-bold">{sensitivity}% Strict</span>
                  <span>Maximum</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Feed */}
        <div className="lg:col-span-2">
          <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-6 h-full">
            <h2 className="text-xl font-bold text-text-light mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-gold" />
              Global Intelligence Feed
            </h2>

            <div className="space-y-4">
              {globalFeed.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-4 rounded-lg border ${item.alert ? 'bg-rose-500/10 border-rose-500/30' : 'bg-charcoal-deep border-charcoal-light'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 px-2 py-1 rounded">
                      {item.platform}
                    </span>
                    <span className="text-xs text-text-muted">{item.time}</span>
                  </div>
                  <p className="text-sm text-text-light">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
