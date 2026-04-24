"use client";

import { motion } from "framer-motion";

const mockedEvents = [
  "🔥 New Subscriber on YouTube",
  "🚀 Sign-up via Reddit Thread",
  "💬 5 new Discord mentions",
  "✅ Twitter post automatically audited and passed",
  "👀 TikTok video hitting viral threshold",
  "⚡ Telegram bot answered 3 pricing queries",
  "📩 12 new Email signups from campaign",
];

export function LiveTicker() {
  return (
    <div className="h-10 shrink-0 bg-[#0A0A0A] border-t border-charcoal-mid overflow-hidden flex items-center relative w-full text-sm font-medium z-50">
      <div className="absolute left-0 w-8 h-full bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
      <div className="absolute right-0 w-8 h-full bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />
      
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          repeat: Infinity, 
          duration: 30, 
          ease: "linear" 
        }}
      >
        {[...mockedEvents, ...mockedEvents].map((event, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            <span className="text-gold tracking-wide whitespace-nowrap">{event}</span>
            <span className="text-charcoal-mid">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
