"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";

// Mock calendar data
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const mockScheduledPosts = [
  { id: 1, day: 14, platform: "Twitter", time: "10:00 AM", status: "Scheduled" },
  { id: 2, day: 14, platform: "LinkedIn", time: "2:00 PM", status: "Scheduled" },
  { id: 3, day: 16, platform: "Meta", time: "11:30 AM", status: "Draft" },
  { id: 4, day: 18, platform: "Twitter", time: "9:00 AM", status: "Scheduled" },
  { id: 5, day: 22, platform: "LinkedIn", time: "1:00 PM", status: "Scheduled" },
];

export default function OmniChannelManager() {
  const [currentMonth, setCurrentMonth] = useState("August 2026");

  // Generate a mock grid of 35 days (5 weeks)
  const calendarGrid = Array.from({ length: 35 }, (_, i) => i - 2); // Start from previous month's end

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-light">Omni-Channel Manager</h1>
          <p className="text-text-main mt-1">Schedule and synchronize campaigns across all networks</p>
        </div>
        <button className="bg-gold hover:bg-gold-hover text-charcoal-deep px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors">
          <Plus className="w-4 h-4" />
          Schedule Post
        </button>
      </div>

      <div className="bg-charcoal-mid/40 border border-charcoal-light rounded-xl overflow-hidden">
        {/* Calendar Header */}
        <div className="flex items-center justify-between p-6 border-b border-charcoal-light bg-charcoal-deep/50">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-text-light">{currentMonth}</h2>
            <div className="flex bg-charcoal-mid rounded-lg p-1 border border-charcoal-light">
              <button className="p-1 hover:bg-charcoal-light rounded text-text-main hover:text-text-light transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="p-1 hover:bg-charcoal-light rounded text-text-main hover:text-text-light transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-blue-400"></span> Twitter
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-blue-600"></span> LinkedIn
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full bg-indigo-500"></span> Meta
            </div>
          </div>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 border-b border-charcoal-light bg-charcoal-mid/50">
          {days.map(day => (
            <div key={day} className="py-3 text-center text-sm font-bold text-text-main uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 bg-charcoal-deep">
          {calendarGrid.map((dayNum, idx) => {
            const isCurrentMonth = dayNum > 0 && dayNum <= 31;
            const displayDay = dayNum <= 0 ? 31 + dayNum : dayNum > 31 ? dayNum - 31 : dayNum;
            const dayPosts = isCurrentMonth ? mockScheduledPosts.filter(p => p.day === dayNum) : [];
            const isToday = isCurrentMonth && dayNum === 14;

            return (
              <div 
                key={idx} 
                className={`min-h-[120px] border-r border-b border-charcoal-light/50 p-2 transition-colors hover:bg-charcoal-mid/30
                  ${!isCurrentMonth ? "opacity-30 bg-charcoal-deep/80" : ""}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full
                    ${isToday ? "bg-gold text-charcoal-deep" : "text-text-main"}`}
                  >
                    {displayDay}
                  </span>
                </div>
                
                <div className="space-y-1">
                  {dayPosts.map(post => (
                    <motion.div 
                      key={post.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`text-xs p-1.5 rounded truncate border
                        ${post.platform === 'Twitter' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 
                          post.platform === 'LinkedIn' ? 'bg-blue-700/10 border-blue-700/20 text-blue-500' : 
                          'bg-indigo-600/10 border-indigo-600/20 text-indigo-400'}`}
                    >
                      {post.time} - {post.platform}
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
