"use client";

import { motion } from "framer-motion";
import { Users, Crown, CreditCard, AlertCircle, TrendingUp } from "lucide-react";
import { GrowthChart } from "@/components/dashboard/GrowthChart";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-light">Command Console</h1>
          <p className="text-gold font-medium mt-1">The 30-Day Mission: AskLumenAI Growth Sprint</p>
        </div>
      </div>

      {/* AI Strategy Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#121212] border-l-4 border-l-gold border-y border-r border-charcoal-light/50 rounded-r-xl p-5 shadow-lg shadow-gold/5 flex items-start gap-4 relative overflow-hidden"
      >
        {/* Subtle glass effect glow */}
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none"></div>
        
        <div className="bg-danger/10 p-2 rounded-full flex-shrink-0 mt-1">
          <AlertCircle className="text-danger w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h3 className="text-danger font-bold text-lg flex items-center gap-2">
            🚨 AI Insight
          </h3>
          <p className="text-text-light text-base mt-1">
            Instagram Reel reach dropped by <span className="text-danger font-bold">12%</span> today. 
            Recommending immediate activation of Tier-2 Campus Ambassadors.
          </p>
          <div className="mt-4 flex gap-3">
            <button className="bg-gold hover:bg-gold-hover text-[#121212] font-bold px-4 py-2 rounded-lg text-sm transition-colors shadow-md shadow-gold/20">
              Activate Tier-2 Ambassadors
            </button>
            <button className="bg-charcoal-mid border border-charcoal-light hover:border-gold/50 text-text-light px-4 py-2 rounded-lg text-sm transition-colors">
              Dismiss
            </button>
          </div>
        </div>
      </motion.div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Users Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#121212] border border-charcoal-light hover:border-gold/30 rounded-xl p-6 shadow-xl transition-all duration-300 group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-charcoal-mid/50 rounded-lg group-hover:bg-gold/10 transition-colors">
              <Users className="w-6 h-6 text-gold" />
            </div>
            <span className="bg-success/10 text-success text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +15%
            </span>
          </div>
          <div>
            <p className="text-text-main text-sm uppercase tracking-wider font-bold mb-1">Total Users</p>
            <div className="flex items-baseline gap-2 mb-3">
              <h3 className="text-4xl font-bold text-text-light">18,450</h3>
              <span className="text-text-main font-medium">/ 30,000</span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-charcoal-mid rounded-full h-2.5 overflow-hidden">
              <div className="bg-gold h-2.5 rounded-full" style={{ width: "61.5%" }}></div>
            </div>
            <p className="text-right text-xs text-text-main mt-1">61.5% to Goal</p>
          </div>
        </motion.div>

        {/* Paid Subscribers Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121212] border border-charcoal-light hover:border-gold/30 rounded-xl p-6 shadow-xl transition-all duration-300 group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-charcoal-mid/50 rounded-lg group-hover:bg-gold/10 transition-colors">
              <Crown className="w-6 h-6 text-gold" />
            </div>
            <span className="bg-success/10 text-success text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +8%
            </span>
          </div>
          <div>
            <p className="text-text-main text-sm uppercase tracking-wider font-bold mb-1">Paid Subscribers</p>
            <div className="flex items-baseline gap-2 mb-3">
              <h3 className="text-4xl font-bold text-text-light">312</h3>
              <span className="text-text-main font-medium">/ 500</span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-charcoal-mid rounded-full h-2.5 overflow-hidden">
              <div className="bg-gold h-2.5 rounded-full" style={{ width: "62.4%" }}></div>
            </div>
            <p className="text-right text-xs text-text-main mt-1">62.4% to Goal</p>
          </div>
        </motion.div>

        {/* MRR Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121212] border border-charcoal-light hover:border-gold/30 rounded-xl p-6 shadow-xl transition-all duration-300 group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-charcoal-mid/50 rounded-lg group-hover:bg-gold/10 transition-colors">
              <CreditCard className="w-6 h-6 text-gold" />
            </div>
            <span className="bg-success/10 text-success text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +22%
            </span>
          </div>
          <div className="flex flex-col h-[calc(100%-3rem)] justify-end">
            <p className="text-text-main text-sm uppercase tracking-wider font-bold mb-1">Monthly Recurring Revenue</p>
            <div className="flex items-baseline gap-1">
              <span className="text-xl text-gold font-bold">₹</span>
              <h3 className="text-4xl font-bold text-text-light">3,90,000</h3>
            </div>
            <p className="text-success text-sm mt-3 font-medium">Currently on track for ₹5M Annual Run Rate</p>
          </div>
        </motion.div>
      </div>

      {/* Main Chart Area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-[#121212] border border-charcoal-light rounded-xl p-6 shadow-xl relative overflow-hidden"
      >
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gold/5 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div>
            <h3 className="text-xl font-bold text-text-light">User Growth Trajectory</h3>
            <p className="text-text-main text-sm">Last 14 Days Performance</p>
          </div>
          <select className="bg-charcoal-deep border border-charcoal-light text-text-light text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-gold/50">
            <option>Last 14 Days</option>
            <option>Last 30 Days</option>
            <option>All Time</option>
          </select>
        </div>
        
        <div className="h-80 w-full relative z-10">
          <GrowthChart />
        </div>
      </motion.div>
    </div>
  );
}
