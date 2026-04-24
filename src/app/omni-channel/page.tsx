"use client";

import { motion } from "framer-motion";
import { 
  Video, 
  MessageCircle, 
  Send, 
  Mail, 
  Phone, 
  Share2, 
  Globe, 
  MessageSquare,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  Activity
} from "lucide-react";

const platforms = [
  { name: "YouTube", icon: Video, status: "Active", type: "Video Hub" },
  { name: "TikTok", icon: Activity, status: "Active", type: "Video Hub" },
  { name: "Discord", icon: MessageCircle, status: "Monitoring", type: "Community Socket" },
  { name: "Telegram", icon: Send, status: "Active", type: "Community Socket" },
  { name: "Reddit", icon: MessageCircle, status: "Monitoring", type: "Community Socket" },
  { name: "Email (SendGrid)", icon: Mail, status: "Active", type: "Direct Channel" },
  { name: "WhatsApp (Cloud)", icon: Phone, status: "Alert", type: "Direct Channel" },
  { name: "Meta (FB/IG)", icon: Share2, status: "Active", type: "Current Channel" },
  { name: "LinkedIn", icon: Globe, status: "Monitoring", type: "Current Channel" },
  { name: "X (Twitter)", icon: MessageSquare, status: "Active", type: "Current Channel" },
];

export default function OmniChannelManager() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text-light mb-2">Omni-Channel Matrix</h1>
          <p className="text-text-main text-sm">Control, monitor, and push content to all integrated platforms.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Platform Status */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {platforms.map((platform, i) => {
              const Icon = platform.icon;
              return (
                <motion.div 
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-charcoal-mid border border-charcoal-light rounded-xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-charcoal-deep flex items-center justify-center">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-light">{platform.name}</h3>
                      <p className="text-xs text-text-muted">{platform.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {platform.status === "Active" && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    {platform.status === "Monitoring" && <Activity className="w-4 h-4 text-blue-500" />}
                    {platform.status === "Alert" && <AlertCircle className="w-4 h-4 text-rose-500" />}
                    <span className={`text-xs font-medium
                      ${platform.status === "Active" ? "text-emerald-500" : ""}
                      ${platform.status === "Monitoring" ? "text-blue-500" : ""}
                      ${platform.status === "Alert" ? "text-rose-500" : ""}
                    `}>
                      {platform.status}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Master Post Engine */}
        <div className="lg:col-span-1">
          <div className="bg-charcoal-mid border border-charcoal-light rounded-xl p-6 sticky top-6">
            <h2 className="text-xl font-bold text-text-light mb-4 flex items-center gap-2">
              <Send className="w-5 h-5 text-gold" />
              Omni-Publishing Engine
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-main mb-1">Master Payload</label>
                <textarea 
                  className="w-full bg-charcoal-deep border border-charcoal-light rounded-lg p-3 text-text-light focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors resize-none h-32"
                  placeholder="Enter the core message. AI will auto-format for character limits, thread sizes, and hashtag density per platform..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-main mb-1">Media Assets</label>
                <div className="border-2 border-dashed border-charcoal-light rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-gold/50 transition-colors cursor-pointer bg-charcoal-deep/50">
                  <PlusCircle className="w-6 h-6 text-gold mb-2" />
                  <p className="text-sm text-text-light font-medium">Upload Master Image/Video</p>
                  <p className="text-xs text-text-muted mt-1">AI auto-crops to 1:1, 9:16, 16:9</p>
                </div>
              </div>

              <button className="w-full bg-gold hover:bg-gold-light text-charcoal-deep font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Initialize Master Push
              </button>

              <div className="text-xs text-text-muted text-center flex items-center justify-center gap-1 mt-4">
                <Activity className="w-3 h-3" />
                Protected by Standard Audit Engine
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
