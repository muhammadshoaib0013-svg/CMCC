"use client";

import { useState, useRef } from "react";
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
const PUSH_STEPS = [
  "Analyzing payload syntax...",
  "Formatting for LinkedIn...",
  "Optimizing for TikTok...",
  "Generating Twitter thread...",
  "Dispatching to Discord webhooks...",
  "Finalizing SendGrid broadcast..."
];

export default function OmniChannelManager() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isPushing, setIsPushing] = useState(false);
  const [pushProgress, setPushProgress] = useState(0);
  const [pushStatusText, setPushStatusText] = useState("");
  const [pushComplete, setPushComplete] = useState(false);

  const handleMasterPush = () => {
    if (isPushing || pushComplete) return;
    setIsPushing(true);
    setPushProgress(0);
    setPushComplete(false);
    
    let progress = 0;
    let stepIndex = 0;
    setPushStatusText(PUSH_STEPS[0]);

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setPushComplete(true);
        setIsPushing(false);
        setPushStatusText("Success: Post Dispatched to All Nodes");
      } else {
        const expectedStep = Math.floor((progress / 100) * PUSH_STEPS.length);
        if (expectedStep !== stepIndex && expectedStep < PUSH_STEPS.length) {
          stepIndex = expectedStep;
          setPushStatusText(PUSH_STEPS[stepIndex]);
        }
      }
      setPushProgress(progress);
    }, 200);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadProgress(0);
      
      // Mock upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 20) + 10;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
        }
        setUploadProgress(progress);
      }, 300);
    }
  };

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
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-charcoal-light rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-gold/50 transition-colors cursor-pointer bg-charcoal-deep/50 relative overflow-hidden"
                >
                  <input 
                    type="file" 
                    className="hidden" 
                    ref={fileInputRef} 
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                  />
                  {selectedFile ? (
                    <div className="w-full z-10">
                      <p className="text-sm font-medium text-text-light truncate px-4">{selectedFile.name}</p>
                      {uploadProgress < 100 ? (
                        <div className="mt-3 w-full max-w-xs mx-auto bg-charcoal-deep rounded-full h-1.5 overflow-hidden border border-charcoal-light">
                          <div 
                            className="bg-gold h-full transition-all duration-300" 
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      ) : (
                        <p className="text-xs text-success flex items-center justify-center gap-1 mt-2">
                          <CheckCircle2 className="w-4 h-4" /> Asset Ready
                        </p>
                      )}
                    </div>
                  ) : (
                    <>
                      <PlusCircle className="w-6 h-6 text-gold mb-2" />
                      <p className="text-sm text-text-light font-medium">Upload Master Image/Video</p>
                      <p className="text-xs text-text-muted mt-1">AI auto-crops to 1:1, 9:16, 16:9</p>
                    </>
                  )}
                  {/* Subtle background fill for upload progress */}
                  {selectedFile && uploadProgress > 0 && uploadProgress < 100 && (
                    <div 
                      className="absolute left-0 top-0 bottom-0 bg-gold/5 transition-all duration-300" 
                      style={{ width: `${uploadProgress}%` }} 
                    />
                  )}
                </div>
              </div>

              <div className="relative">
                <button 
                  onClick={handleMasterPush}
                  disabled={isPushing || pushComplete}
                  className={`w-full font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 overflow-hidden
                    ${pushComplete 
                      ? "bg-success/20 text-success border border-success/30 cursor-default" 
                      : "bg-gold hover:bg-gold-light text-charcoal-deep shadow-[0_0_15px_rgba(255,215,0,0.2)] hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                    }
                  `}
                >
                  {pushComplete ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      {pushStatusText}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 relative z-10" />
                      <span className="relative z-10">{isPushing ? pushStatusText : "Initialize Master Push"}</span>
                      
                      {/* Push Progress Fill */}
                      {isPushing && (
                        <div 
                          className="absolute left-0 top-0 bottom-0 bg-white/30 transition-all duration-200"
                          style={{ width: `${pushProgress}%` }}
                        />
                      )}
                    </>
                  )}
                </button>
              </div>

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
