"use client";

import { motion } from "framer-motion";
import { Hexagon } from "lucide-react";

const nodes = [
  { id: 1, name: "YouTube Main", status: "Active" },
  { id: 2, name: "YouTube Shorts", status: "Active" },
  { id: 3, name: "TikTok Global", status: "Alert" },
  { id: 4, name: "Discord Server", status: "Monitoring" },
  { id: 5, name: "Telegram Channel", status: "Active" },
  { id: 6, name: "Reddit r/tech", status: "Monitoring" },
  { id: 7, name: "X (Twitter) Official", status: "Active" },
  { id: 8, name: "LinkedIn Page", status: "Active" },
  { id: 9, name: "Meta Ads Acc", status: "Monitoring" },
];

export default function BeeHiveMap() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text-light flex items-center gap-3">
            <Hexagon className="w-8 h-8 text-gold" />
            Bee-Hive Command Map
          </h1>
          <p className="text-text-main text-sm mt-2">Live visual topography of all connected integration nodes.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-xs font-medium bg-charcoal-mid px-3 py-1.5 rounded-full border border-charcoal-light">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Active (5)
          </div>
          <div className="flex items-center gap-2 text-xs font-medium bg-charcoal-mid px-3 py-1.5 rounded-full border border-charcoal-light">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> Monitoring (3)
          </div>
          <div className="flex items-center gap-2 text-xs font-medium bg-charcoal-mid px-3 py-1.5 rounded-full border border-charcoal-light">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" /> Alert (1)
          </div>
        </div>
      </div>

      <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-8 min-h-[500px] relative overflow-hidden flex flex-wrap justify-center content-center gap-8">
        {/* Center Node Area Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
          <div className="w-[500px] h-[500px] border border-gold/10 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-gold/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
        </div>

        {nodes.map((node, i) => {
          let colorClass = "text-emerald-500 bg-emerald-500/10 border-emerald-500/30";
          if (node.status === "Monitoring") colorClass = "text-blue-500 bg-blue-500/10 border-blue-500/30";
          if (node.status === "Alert") colorClass = "text-rose-500 bg-rose-500/10 border-rose-500/30";

          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className={`relative z-10 w-40 h-40 rounded-xl flex flex-col items-center justify-center text-center p-4 border backdrop-blur-sm ${colorClass} hover:scale-105 transition-transform cursor-pointer`}
            >
              <Hexagon className="w-8 h-8 mb-2 opacity-80" />
              <span className="font-bold text-sm text-text-light">{node.name}</span>
              <span className="text-xs uppercase tracking-wider font-semibold mt-2 opacity-80">{node.status}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
